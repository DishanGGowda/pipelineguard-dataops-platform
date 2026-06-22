import pandas as pd
from sqlalchemy import create_engine

DB_URL = "postgresql://admin:admin123@postgres:5432/pipelineguard"

engine = create_engine(DB_URL)

print("Loading dags...")
pd.read_csv("data/raw/dags.csv").to_sql(
    "dags",
    engine,
    if_exists="append",
    index=False
)

print("Loading dag_runs...")
pd.read_csv("data/raw/dag_runs.csv").to_sql(
    "dag_runs",
    engine,
    if_exists="append",
    index=False
)

print("Loading task_runs...")
pd.read_csv("data/raw/task_runs.csv").to_sql(
    "task_runs",
    engine,
    if_exists="append",
    index=False
)

print("Loading sla_breaches...")
pd.read_csv("data/raw/sla_breaches.csv").to_sql(
    "sla_breaches",
    engine,
    if_exists="append",
    index=False
)

print("Loading alerts...")
pd.read_csv("data/raw/alerts.csv").to_sql(
    "alerts",
    engine,
    if_exists="append",
    index=False
)

print("Data load complete.")