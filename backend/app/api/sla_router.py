from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text

from app.db.database import get_db

router = APIRouter(
    prefix="/sla-breaches",
    tags=["SLA Monitoring"]
)


@router.get("")
def get_sla_breaches(
    db: Session = Depends(get_db)
):

    result = db.execute(
        text("""
            SELECT
                breach_id,
                dag_id,
                delay_minutes,
                severity
            FROM sla_breaches
            ORDER BY delay_minutes DESC
        """)
    )

    return result.mappings().all()