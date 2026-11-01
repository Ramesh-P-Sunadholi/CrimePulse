import os

import anthropic
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import FilingDocument, Offence

MODEL = "claude-sonnet-4-5"
MAX_MATCHES = 5

SYSTEM_LINES = [
    "You are a legal-information assistant for India's criminal justice system.",
    "Answer the user's question as a practical, numbered step-by-step solution.",
    "Prefer the offence library below for sections, punishments and documents. If the library does not cover the question, answer from general knowledge and say so in the summary.",
    "Keep steps short and concrete. Mention the forum, the authority to approach, and any time limits only when you are sure of them.",
    "This is general information, not legal advice; do not claim certainty about the user's own case.",
    "Reply in the language the user wrote in.",
    "",
    "Offence library:",
]

ANSWER_TOOL = {
    "name": "step_by_step_answer",
    "description": "Return the answer as a summary, ordered steps and references.",
    "input_schema": {
        "type": "object",
        "properties": {
            "summary": {
                "type": "string",
                "description": "One or two sentences answering the question directly",
            },
            "steps": {
                "type": "array",
                "items": {"type": "string"},
                "minItems": 1,
                "maxItems": 10,
                "description": "Ordered, practical steps the person can take",
            },
            "references": {
                "type": "array",
                "items": {"type": "string"},
                "description": "Acts and sections relied on, for example 'BNSS Section 413'",
            },
        },
        "required": ["summary", "steps", "references"],
    },
}


def _documents_by_offence(db: Session) -> dict[str, list[FilingDocument]]:
    grouped: dict[str, list[FilingDocument]] = {}
    for doc in db.scalars(select(FilingDocument).order_by(FilingDocument.id)).all():
        grouped.setdefault(doc.offence_id, []).append(doc)
    return grouped


def _offence_dict(offence: Offence, documents: list[FilingDocument]) -> dict:
    return {
        "id": offence.id,
        "title": offence.title,
        "act": offence.act,
        "section": offence.section,
        "summary": offence.summary,
        "punishment": offence.punishment,
        "is_punishable": offence.is_punishable,
        "cognizable": offence.cognizable,
        "bailable": offence.bailable,
        "court_can_consider": offence.court_can_consider,
        "documents": documents,
    }


def catalog(db: Session) -> list[dict]:
    docs = _documents_by_offence(db)
    offences = db.scalars(select(Offence).order_by(Offence.title)).all()
    return [_offence_dict(o, docs.get(o.id, [])) for o in offences]


def match_offences(db: Session, description: str, pdf_text: str = "") -> list[dict]:
    text = f"{description}\n{pdf_text}".lower()
    scored = []
    for offence in db.scalars(select(Offence)).all():
        keywords = [keyword.strip() for keyword in offence.keywords.split(",")]
        score = sum(1 for keyword in keywords if keyword and keyword in text)
        if score > 0:
            scored.append((score, offence))
    scored.sort(key=lambda pair: pair[0], reverse=True)
    docs = _documents_by_offence(db)
    return [_offence_dict(o, docs.get(o.id, [])) for _, o in scored[:MAX_MATCHES]]


def offences_by_ids(db: Session, ids: list[str]) -> list[dict]:
    if not ids:
        return []
    docs = _documents_by_offence(db)
    rows = {o.id: o for o in db.scalars(select(Offence).where(Offence.id.in_(ids))).all()}
    return [_offence_dict(rows[i], docs.get(i, [])) for i in ids if i in rows]


def _library_text(db: Session) -> str:
    docs = _documents_by_offence(db)
    blocks = []
    for offence in db.scalars(select(Offence)).all():
        lines = [f"[{offence.act}, {offence.section}] {offence.title}", offence.summary, f"Punishment: {offence.punishment}"]
        doc_list = docs.get(offence.id, [])
        if doc_list:
            lines.append("Documents:")
            lines += [f"  - {d.name}: {d.purpose} ({d.filing_route})" for d in doc_list]
        blocks.append("\n".join(lines))
    return "\n\n".join(blocks)


def answer_question(db: Session, question: str, pdf_text: str = "") -> dict:
    api_key = os.environ.get("ANTHROPIC_API_KEY")
    if not api_key:
        raise RuntimeError("ANTHROPIC_API_KEY is not set.")
    system = "\n".join(SYSTEM_LINES + [_library_text(db)])
    prompt = f"{question}\n\nUploaded document text:\n{pdf_text}" if pdf_text else question
    client = anthropic.Anthropic(api_key=api_key, timeout=60.0)
    message = client.messages.create(
        model=MODEL,
        max_tokens=2048,
        system=system,
        tools=[ANSWER_TOOL],
        tool_choice={"type": "tool", "name": ANSWER_TOOL["name"]},
        messages=[{"role": "user", "content": prompt}],
    )
    block = next(b for b in message.content if b.type == "tool_use")
    data = block.input
    steps = [str(step) for step in data["steps"]]
    if not 1 <= len(steps) <= 10:
        raise ValueError("The answer must contain between 1 and 10 steps.")
    return {
        "summary": str(data["summary"]),
        "steps": steps,
        "references": [str(ref) for ref in data["references"]],
    }
