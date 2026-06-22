from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.db.database import get_db
from app.services.dag_service import get_all_dags

router = APIRouter(
    prefix="/pipelines",
    tags=["Pipelines"]
)

@router.get("")
def list_pipelines(
    db: Session = Depends(get_db)
):

    return get_all_dags(db)