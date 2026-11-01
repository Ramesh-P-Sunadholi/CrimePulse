from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import FilingDocument, Offence
from app.seed_data import DOCUMENTS, OFFENCES


def seed_if_empty(db: Session) -> None:
    if db.scalar(select(func.count()).select_from(Offence)):
        return
    db.add_all(Offence(**row) for row in OFFENCES)
    db.add_all(FilingDocument(**row) for row in DOCUMENTS)
    db.commit()
