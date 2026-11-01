import logging

from fastapi import APIRouter, Depends, File, Form, Request, UploadFile
from fastapi.concurrency import run_in_threadpool
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.analysis import answer_question, catalog, match_offences, offences_by_ids
from app.auth import is_admin, require_user
from app.db import get_db
from app.i18n import localize, page_strings, strings
from app.models import AuthSession, IncidentCase, Offence, User
from app.pdf import MAX_PDF_BYTES, is_pdf, read_pdf_text
from app.web import get_locale, render

router = APIRouter()
logger = logging.getLogger("crimepulse")

KIND_IDS = ["theft", "fraud", "threat", "assault"]
KIND_PHRASES = {
    "theft": "Someone stole my belongings.",
    "fraud": "A person took money from me online and did not deliver what was promised.",
    "threat": "Someone is threatening to hurt me through messages.",
    "assault": "Someone physically attacked and injured me.",
}
GUIDED_STEPS = 3


def _home(request: Request, user: User, **state):
    defaults = {
        "question": "",
        "results": None,
        "steps": None,
        "steps_error": False,
        "error": False,
        "pdf_error": None,
        "saved": False,
        "save_error": False,
    }
    return render(request, "home.html", user=user, **{**defaults, **state})


@router.get("/")
def home(request: Request, user: User = Depends(require_user)):
    return _home(request, user)


@router.post("/")
async def analyze(
    request: Request,
    description: str = Form(""),
    pdf: UploadFile | None = File(None),
    user: User = Depends(require_user),
    db: Session = Depends(get_db),
):
    t = strings(get_locale(request))
    question = description.strip()[:2000]
    pdf_bytes = None
    if pdf is not None and pdf.filename:
        pdf_bytes = await pdf.read()
        if len(pdf_bytes) > MAX_PDF_BYTES:
            return _home(request, user, question=question, pdf_error=t["analyze"]["pdfTooLarge"])
        if not is_pdf(pdf_bytes):
            return _home(request, user, question=question, pdf_error=t["analyze"]["pdfNotPdf"])
    if pdf_bytes is None and len(question) < 10:
        return _home(request, user, question=question)

    pdf_text = ""
    try:
        if pdf_bytes:
            pdf_text = await run_in_threadpool(read_pdf_text, pdf_bytes)
        results = match_offences(db, question, pdf_text)
    except Exception:
        logger.exception("Incident analysis failed")
        return _home(request, user, question=question, error=True, steps_error=True)

    steps, steps_error = None, False
    try:
        steps = await run_in_threadpool(answer_question, db, question, pdf_text)
    except Exception as exc:
        logger.warning("Step-by-step answer unavailable: %s", exc)
        steps_error = True
    return _home(request, user, question=question, results=results, steps=steps, steps_error=steps_error)


@router.post("/save-case")
def save_case(
    request: Request,
    description: str = Form(""),
    offence_ids: str = Form(""),
    user: User = Depends(require_user),
    db: Session = Depends(get_db),
):
    question = description.strip()
    ids = [i.strip() for i in offence_ids.split(",") if i.strip()][:20]
    results = offences_by_ids(db, ids)
    valid = 10 <= len(question) <= 2000
    if valid:
        db.add(
            IncidentCase(
                owner_email=user.email,
                description=question,
                offence_ids=",".join(o["id"] for o in results),
            )
        )
        db.commit()
    return _home(request, user, question=question, results=results, saved=valid, save_error=not valid)


def build_description(kind: str, date: str, place: str, details: str) -> str:
    parts = [
        KIND_PHRASES.get(kind, ""),
        f"Date of incident: {date}." if date else "",
        f"Place: {place.strip()}." if place.strip() else "",
        details.strip(),
    ]
    return " ".join(part for part in parts if part)


def _guided(request: Request, user: User, state: dict, results=None, analyze_error=False):
    locale = get_locale(request)
    g = page_strings(locale)["guided"]
    return render(
        request,
        "guided.html",
        user=user,
        **state,
        step_label=g["stepLabel"].format(current=state["step"] + 1, total=GUIDED_STEPS),
        kinds=[(kind, g["kinds"][kind]) for kind in KIND_IDS],
        results=results,
        analyze_error=analyze_error,
    )


@router.get("/guided")
def guided_page(request: Request, user: User = Depends(require_user)):
    return _guided(request, user, {"step": 0, "kind": "", "date": "", "place": "", "details": ""})


@router.post("/guided")
def guided_submit(
    request: Request,
    step: int = Form(0),
    kind: str = Form(""),
    date: str = Form(""),
    place: str = Form(""),
    details: str = Form(""),
    action: str = Form(""),
    user: User = Depends(require_user),
    db: Session = Depends(get_db),
):
    kind = kind if kind in KIND_IDS else ""
    step = min(max(step, 0), GUIDED_STEPS - 1)
    results, analyze_error = None, False
    if action == "back":
        step = max(step - 1, 0)
    elif action == "next" and not (step == 0 and not kind):
        if step == 0 and not details:
            details = build_description(kind, date, place, details)
        step = min(step + 1, GUIDED_STEPS - 1)
    elif action == "analyze" and len(details.strip()) >= 10:
        try:
            results = match_offences(db, build_description(kind, date, place, details))
        except Exception:
            logger.exception("Guided analysis failed")
            analyze_error = True
    state = {"step": step, "kind": kind, "date": date, "place": place, "details": details}
    return _guided(request, user, state, results=results, analyze_error=analyze_error)


@router.get("/library")
def library(request: Request, q: str = "", user: User = Depends(require_user), db: Session = Depends(get_db)):
    locale = get_locale(request)
    term = q.strip().lower()
    visible = []
    for raw in catalog(db):
        local = localize(raw, locale)
        haystack = " ".join(
            [raw["title"], raw["act"], raw["section"], raw["summary"], local["title"], local["summary"]]
        ).lower()
        if not term or term in haystack:
            visible.append(local)
    return render(
        request,
        "library.html",
        user=user,
        query=q,
        offences=visible,
        no_match=strings(locale)["library"]["noMatch"].format(query=q),
    )


@router.get("/filing")
def filing(request: Request, offence: str = "", user: User = Depends(require_user), db: Session = Depends(get_db)):
    locale = get_locale(request)
    rows = catalog(db)
    raw = next((o for o in rows if o["id"] == offence), rows[0] if rows else None)
    selected = localize(raw, locale) if raw else None
    return render(
        request,
        "filing.html",
        user=user,
        offences=[localize(o, locale) for o in rows],
        selected=selected,
        documents=selected["documents"] if selected else [],
    )


@router.get("/cases")
def cases(request: Request, view: str = "", user: User = Depends(require_user), db: Session = Depends(get_db)):
    admin = is_admin(user.email)
    mine_only = view == "mine"
    stmt = select(IncidentCase).order_by(IncidentCase.created_at.desc())
    if not admin:
        stmt = stmt.where(IncidentCase.owner_email == user.email)
    rows = db.scalars(stmt).all()
    if mine_only:
        rows = [c for c in rows if c.owner_email == user.email]
    titles = {o.id: o.title for o in db.scalars(select(Offence)).all()}
    items = [
        {
            "created_at": c.created_at,
            "owner_email": c.owner_email,
            "description": c.description,
            "titles": [titles.get(i, i) for i in c.offence_ids.split(",") if i],
        }
        for c in rows
    ]
    show_owner = admin and not mine_only
    return render(
        request,
        "cases.html",
        user=user,
        cases=items,
        show_owner=show_owner,
        heading="All users' cases" if show_owner else "Your cases",
    )


@router.get("/profile")
def profile(request: Request, user: User = Depends(require_user), db: Session = Depends(get_db)):
    users = None
    if is_admin(user.email):
        last_seen = select(func.max(AuthSession.updated_at)).where(AuthSession.user_id == User.id).scalar_subquery()
        case_count = (
            select(func.count(IncidentCase.id)).where(IncidentCase.owner_email == User.email).scalar_subquery()
        )
        rows = db.execute(
            select(
                User.name,
                User.email,
                User.created_at,
                last_seen.label("last_seen"),
                case_count.label("case_count"),
            ).order_by(User.created_at.desc())
        ).all()
        users = [
            {
                "name": r.name,
                "email": r.email,
                "created_at": r.created_at,
                "last_seen": r.last_seen,
                "case_count": r.case_count,
            }
            for r in rows
        ]
    return render(request, "profile.html", user=user, users=users)
