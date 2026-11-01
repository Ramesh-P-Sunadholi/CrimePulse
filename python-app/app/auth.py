import hashlib
import hmac
import os
import secrets
from datetime import timedelta

from fastapi import Depends, Request
from sqlalchemy import delete
from sqlalchemy.orm import Session

from app.db import get_db
from app.models import AuthSession, User, aware, utcnow

SESSION_COOKIE = "crimepulse_session"
SESSION_TTL = timedelta(days=30)
ADMIN_EMAILS = ["rp@gmail.com"]
_SECRET = (os.environ.get("SESSION_SECRET") or secrets.token_hex(32)).encode()


class LoginRequired(Exception):
    pass


def is_admin(email: str | None) -> bool:
    return bool(email) and email.lower() in ADMIN_EMAILS


def _scrypt(password: str, salt: bytes) -> bytes:
    return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1, dklen=32)


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    return f"scrypt${salt.hex()}${_scrypt(password, salt).hex()}"


def verify_password(password: str, stored: str) -> bool:
    try:
        _, salt_hex, digest_hex = stored.split("$")
    except ValueError:
        return False
    return hmac.compare_digest(_scrypt(password, bytes.fromhex(salt_hex)).hex(), digest_hex)


def _token_hash(token: str) -> str:
    return hmac.new(_SECRET, token.encode(), hashlib.sha256).hexdigest()


def create_session(db: Session, user: User) -> str:
    token = secrets.token_urlsafe(32)
    now = utcnow()
    db.add(AuthSession(token_hash=_token_hash(token), user_id=user.id, created_at=now, updated_at=now))
    db.commit()
    return token


def end_session(db: Session, request: Request) -> None:
    token = request.cookies.get(SESSION_COOKIE)
    if token:
        db.execute(delete(AuthSession).where(AuthSession.token_hash == _token_hash(token)))
        db.commit()


def current_user(request: Request, db: Session) -> User | None:
    token = request.cookies.get(SESSION_COOKIE)
    if not token:
        return None
    session = db.get(AuthSession, _token_hash(token))
    if session is None:
        return None
    if aware(session.created_at) < utcnow() - SESSION_TTL:
        db.delete(session)
        db.commit()
        return None
    session.updated_at = utcnow()
    db.commit()
    return db.get(User, session.user_id)


def require_user(request: Request, db: Session = Depends(get_db)) -> User:
    user = current_user(request, db)
    if user is None:
        raise LoginRequired()
    return user
