from sqlalchemy import text


def get_recent_alerts(db):

    query = text("""
        SELECT
            alert_id,
            alert_type,
            severity,
            status,
            created_at
        FROM alerts
        ORDER BY created_at DESC
        LIMIT 20
    """)

    result = db.execute(query)

    return result.mappings().all()