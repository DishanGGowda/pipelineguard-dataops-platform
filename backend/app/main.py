from fastapi import FastAPI

from app.api.dag_router import router as dag_router
from app.api.dashboard_router import router as dashboard_router
from app.api.runtime_router import router as runtime_router
from app.api.failure_router import router as failure_router
from app.api.alert_router import router as alert_router
from app.api.recent_alerts_router import router as recent_alerts_router
from app.api.sla_router import router as sla_router
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(
    title="PipelineGuard API",
    version="1.0.0"
)

app.include_router(dag_router)
app.include_router(dashboard_router)
app.include_router(runtime_router)
app.include_router(failure_router)
app.include_router(alert_router)
app.include_router(recent_alerts_router)
app.include_router(sla_router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "PipelineGuard API Running"
    }