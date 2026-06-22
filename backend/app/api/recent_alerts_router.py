from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.database import get_db

from app.services.recent_alerts_service import (
    get_recent_alerts
)

router = APIRouter(
    prefix="/alerts",
    tags=["Alerts"]
)


@router.get("")
def recent_alerts(
    db: Session = Depends(get_db)
):
    return get_recent_alerts(db)