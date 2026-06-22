from sqlalchemy import text


def get_alert_summary(db):

    query = text("""
        SELECT
            severity,
            COUNT(*) AS total_alerts
        FROM alerts
        GROUP BY severity
        ORDER BY total_alerts DESC
    """)

    result = db.execute(query)

    return result.mappings().all()