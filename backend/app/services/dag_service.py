from sqlalchemy import text

def get_all_dags(db):

    query = text(
        """
        SELECT *
        FROM dags
        ORDER BY dag_id
        """
    )

    result = db.execute(query)

    return result.mappings().all()