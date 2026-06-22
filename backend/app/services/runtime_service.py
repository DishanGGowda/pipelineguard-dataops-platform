from sqlalchemy import text


def get_runtime_trends(db):

    query = text("""
        SELECT
            execution_date,
            ROUND(AVG(duration_seconds), 2) AS avg_runtime
        FROM dag_runs
        GROUP BY execution_date
        ORDER BY execution_date
        LIMIT 100
    """)

    result = db.execute(query)

    return result.mappings().all()