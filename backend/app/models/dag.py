from sqlalchemy import Column
from sqlalchemy import String
from sqlalchemy import Integer
from sqlalchemy import Boolean

from sqlalchemy.orm import declarative_base

Base = declarative_base()

class Dag(Base):

    __tablename__ = "dags"

    dag_id = Column(String, primary_key=True)
    dag_name = Column(String)
    owner = Column(String)
    schedule = Column(String)
    sla_minutes = Column(Integer)
    is_active = Column(Boolean)