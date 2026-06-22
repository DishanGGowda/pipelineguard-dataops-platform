from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.database import get_db
from app.services.runtime_service import get_runtime_trends

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/runtime-trends")
def runtime_trends(
    db: Session = Depends(get_db)
):
    return get_runtime_trends(db)