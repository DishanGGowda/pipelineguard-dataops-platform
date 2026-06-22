DROP TABLE IF EXISTS alerts CASCADE;
DROP TABLE IF EXISTS sla_breaches CASCADE;
DROP TABLE IF EXISTS task_runs CASCADE;
DROP TABLE IF EXISTS dag_runs CASCADE;
DROP TABLE IF EXISTS dags CASCADE;

CREATE TABLE dags (
dag_id VARCHAR(50) PRIMARY KEY,
dag_name VARCHAR(255) NOT NULL,
owner VARCHAR(100) NOT NULL,
schedule VARCHAR(50),
sla_minutes INTEGER,
is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE dag_runs (
run_id VARCHAR(50) PRIMARY KEY,

dag_id VARCHAR(50) NOT NULL,

execution_date DATE,

start_time TIMESTAMP,
end_time TIMESTAMP,

status VARCHAR(20),

duration_seconds INTEGER,

CONSTRAINT fk_dag_runs_dag
    FOREIGN KEY (dag_id)
    REFERENCES dags(dag_id)

);


CREATE TABLE task_runs (
task_run_id VARCHAR(50) PRIMARY KEY,

run_id VARCHAR(50) NOT NULL,

task_name VARCHAR(100),

start_time TIMESTAMP,
end_time TIMESTAMP,

status VARCHAR(20),

retry_count INTEGER,

CONSTRAINT fk_task_runs_run
    FOREIGN KEY (run_id)
    REFERENCES dag_runs(run_id)

);


CREATE TABLE sla_breaches (
breach_id VARCHAR(50) PRIMARY KEY,

dag_id VARCHAR(50) NOT NULL,

run_id VARCHAR(50) NOT NULL,

expected_end TIMESTAMP,
actual_end TIMESTAMP,

delay_minutes INTEGER,

severity VARCHAR(20),

CONSTRAINT fk_sla_dag
    FOREIGN KEY (dag_id)
    REFERENCES dags(dag_id),

CONSTRAINT fk_sla_run
    FOREIGN KEY (run_id)
    REFERENCES dag_runs(run_id)

);


CREATE TABLE alerts (
alert_id VARCHAR(50) PRIMARY KEY,

alert_type VARCHAR(50),

dag_id VARCHAR(50) NOT NULL,

run_id VARCHAR(50),

severity VARCHAR(20),

created_at TIMESTAMP,

status VARCHAR(30),

CONSTRAINT fk_alert_dag
    FOREIGN KEY (dag_id)
    REFERENCES dags(dag_id),

CONSTRAINT fk_alert_run
    FOREIGN KEY (run_id)
    REFERENCES dag_runs(run_id)
);


CREATE INDEX idx_dag_runs_dag_id
ON dag_runs(dag_id);

CREATE INDEX idx_task_runs_run_id
ON task_runs(run_id);

CREATE INDEX idx_sla_breaches_dag_id
ON sla_breaches(dag_id);

CREATE INDEX idx_alerts_dag_id
ON alerts(dag_id);

CREATE INDEX idx_alerts_status
ON alerts(status);
