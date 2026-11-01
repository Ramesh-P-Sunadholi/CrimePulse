import re
from uuid import uuid4

from fastapi import APIRouter, Depends, Form, Query, Request
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.auth import (
    SESSION_COOKIE,
    SESSION_TTL,
    create_session,
    current_user,
    end_session,
    hash_password,
    verify_password,
)
from app.db import get_db
from app.i18n import pick_locale
from app.models import User, utcnow
from app.web import LOCALE_COOKIE, render

router = APIRouter()

EMAIL_RE = re.compile(r"[^@\s]+@[^@\s]+\.[^@\s]+")
MARKETING = {
    "app_name": "CrimePulse",
    "tagline": "Legal guidance in plain language",
    "description": "Describe what happened and see the Act and Section that may apply, the punishment, and the documents you need to file a case.",
    "features": [
        "Find applicable offences from a plain-language description",
        "Browse the offence library with punishments and bail status",
        "Get the forms and filing route for each case",
    ],
}


def _auth_page(request: Request, mode: str, status_code: int = 200, **context):
    return render(request, "auth.html", mode=mode, marketing=MARKETING, status_code=status_code, error=None, **context)


def _start_session(db: Session, user: User) -> RedirectResponse:
    token = create_session(db, user)
    response = RedirectResponse("/", status_code=303)
    response.set_cookie(
        SESSION_COOKIE,
        token,
        max_age=int(SESSION_TTL.total_seconds()),
        httponly=True,
        samesite="lax",
    )
    return response


@router.get("/sign-in")
def sign_in_page(request: Request, db: Session = Depends(get_db)):
    if current_user(request, db):
        return RedirectResponse("/", status_code=303)
    return _auth_page(request, "signin", email="")


@router.post("/sign-in")
def sign_in(request: Request, email: str = Form(""), password: str = Form(""), db: Session = Depends(get_db)):
    email = email.strip().lower()
    user = db.scalar(select(User).where(User.email == email))
    if user is None or not verify_password(password, user.password_hash):
        return _auth_page(request, "signin", status_code=401, email=email, error="Invalid email or password.")
    return _start_session(db, user)


@router.get("/sign-up")
def sign_up_page(request: Request, db: Session = Depends(get_db)):
    if current_user(request, db):
        return RedirectResponse("/", status_code=303)
    return _auth_page(request, "signup", name="", email="")


@router.post("/sign-up")
def sign_up(
    request: Request,
    name: str = Form(""),
    email: str = Form(""),
    password: str = Form(""),
    db: Session = Depends(get_db),
):
    email = email.strip().lower()
    name = name.strip()
    if not EMAIL_RE.fullmatch(email):
        return _auth_page(request, "signup", status_code=400, name=name, email=email, error="Enter a valid email address.")
    if len(password) < 8:
        return _auth_page(request, "signup", status_code=400, name=name, email=email, error="Password must be at least 8 characters.")
    if db.scalar(select(User.id).where(User.email == email)):
        return _auth_page(request, "signup", status_code=400, name=name, email=email, error="An account with this email already exists.")
    user = User(
        id=str(uuid4()),
        email=email,
        name=(name or email.split("@")[0])[:200],
        password_hash=hash_password(password),
        created_at=utcnow(),
    )
    db.add(user)
    db.commit()
    return _start_session(db, user)


@router.post("/logout")
def logout(request: Request, db: Session = Depends(get_db)):
    end_session(db, request)
    response = RedirectResponse("/sign-in", status_code=303)
    response.delete_cookie(SESSION_COOKIE)
    return response


@router.get("/set-language")
def set_language(lang: str = "en", next_url: str = Query("/", alias="next")):
    target = next_url if next_url.startswith("/") and not next_url.startswith(("//", "/\\")) else "/"
    response = RedirectResponse(target, status_code=303)
    response.set_cookie(LOCALE_COOKIE, pick_locale(lang), max_age=365 * 24 * 3600, samesite="lax")
    return response
