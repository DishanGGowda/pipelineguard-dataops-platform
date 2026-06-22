from sqlalchemy import text


def get_sla_breaches(db):

    query = text("""
        SELECT
            breach_id,
            dag_id,
            delay_minutes,
            severity
        FROM sla_breaches
        ORDER BY delay_minutes DESC
    """)

    result = db.execute(query)

    return result.mappings().all()