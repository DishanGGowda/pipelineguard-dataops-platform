from sqlalchemy import text


def get_top_failing_pipelines(db):

    query = text("""
        SELECT
            dag_id,
            COUNT(*) AS failure_count
        FROM dag_runs
        WHERE status = 'failed'
        GROUP BY dag_id
        ORDER BY failure_count DESC
        LIMIT 10
    """)

    result = db.execute(query)

    return result.mappings().all()