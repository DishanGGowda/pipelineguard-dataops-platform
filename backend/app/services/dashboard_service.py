from sqlalchemy import text


def get_dashboard_overview(db):

    total_pipelines = db.execute(
        text("SELECT COUNT(*) FROM dags")
    ).scalar()

    active_pipelines = db.execute(
        text(
            """
            SELECT COUNT(*)
            FROM dags
            WHERE is_active = TRUE
            """
        )
    ).scalar()

    total_runs = db.execute(
        text("SELECT COUNT(*) FROM dag_runs")
    ).scalar()

    successful_runs = db.execute(
        text(
            """
            SELECT COUNT(*)
            FROM dag_runs
            WHERE status = 'success'
            """
        )
    ).scalar()

    success_rate = round(
        (successful_runs / total_runs) * 100,
        2
    )

    total_alerts = db.execute(
        text("SELECT COUNT(*) FROM alerts")
    ).scalar()

    open_alerts = db.execute(
        text(
            """
            SELECT COUNT(*)
            FROM alerts
            WHERE status = 'OPEN'
            """
        )
    ).scalar()

    sla_breaches = db.execute(
        text(
            """
            SELECT COUNT(*)
            FROM sla_breaches
            """
        )
    ).scalar()

    return {
        "total_pipelines": total_pipelines,
        "active_pipelines": active_pipelines,
        "total_runs": total_runs,
        "success_rate": success_rate,
        "total_alerts": total_alerts,
        "open_alerts": open_alerts,
        "sla_breaches": sla_breaches
    }