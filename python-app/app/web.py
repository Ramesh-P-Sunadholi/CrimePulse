from pathlib import Path

from fastapi import Request
from fastapi.templating import Jinja2Templates

from app.auth import is_admin
from app.i18n import LOCALES, page_strings, pick_locale, strings
from app.models import aware

LOCALE_COOKIE = "locale"
templates = Jinja2Templates(directory=str(Path(__file__).resolve().parent / "templates"))


def _fmt_date(value) -> str:
    return aware(value).strftime("%Y-%m-%d") if value else "—"


def _fmt_datetime(value) -> str:
    return aware(value).strftime("%Y-%m-%d %H:%M UTC") if value else "—"


templates.env.filters["fdate"] = _fmt_date
templates.env.filters["fdatetime"] = _fmt_datetime


def get_locale(request: Request) -> str:
    return pick_locale(request.cookies.get(LOCALE_COOKIE))


def render(request: Request, template: str, *, user=None, status_code: int = 200, **context):
    locale = get_locale(request)
    url = request.url
    path = url.path + (f"?{url.query}" if url.query else "")
    base = {
        "t": strings(locale),
        "page": page_strings(locale),
        "locale": locale,
        "locales": LOCALES,
        "user": user,
        "is_admin": is_admin(user.email) if user else False,
        "path": path,
    }
    return templates.TemplateResponse(request, template, {**base, **context}, status_code=status_code)
