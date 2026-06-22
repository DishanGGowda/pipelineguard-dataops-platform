from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.database import get_db

from app.services.alert_service import (
    get_alert_summary
)

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/alert-summary")
def alert_summary(
    db: Session = Depends(get_db)
):
    return get_alert_summary(db)