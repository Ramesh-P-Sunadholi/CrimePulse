from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import RedirectResponse
from fastapi.staticfiles import StaticFiles

from app.auth import LoginRequired
from app.db import SessionLocal, init_db
from app.routes import auth as auth_routes
from app.routes import pages as page_routes
from app.seed import seed_if_empty

STATIC_DIR = Path(__file__).resolve().parent / "static"


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    with SessionLocal() as db:
        seed_if_empty(db)
    yield


app = FastAPI(title="CrimePulse", lifespan=lifespan)
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
app.include_router(auth_routes.router)
app.include_router(page_routes.router)


@app.exception_handler(LoginRequired)
async def login_required(_: Request, __: LoginRequired) -> RedirectResponse:
    return RedirectResponse("/sign-in", status_code=303)
