from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.database import get_db

from app.services.failure_service import (
    get_top_failing_pipelines
)

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/top-failing-pipelines")
def top_failing_pipelines(
    db: Session = Depends(get_db)
):
    return get_top_failing_pipelines(db)