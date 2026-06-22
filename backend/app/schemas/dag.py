from pydantic import BaseModel

class DagResponse(BaseModel):

    dag_id: str
    dag_name: str
    owner: str
    schedule: str | None = None
    sla_minutes: int | None = None
    is_active: bool

    class Config:
        from_attributes = True