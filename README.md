# PipelineGuard – Data Pipeline Monitoring & Observability Platform

## Overview

PipelineGuard is a full-stack DataOps and Observability platform designed to monitor enterprise ETL pipelines, track execution health, detect SLA violations, manage alerts, and provide operational visibility into data workflows.

The platform simulates a real-world enterprise monitoring environment where Data Engineers and Platform Teams need to ensure the reliability, performance, and availability of critical data pipelines.

PipelineGuard provides centralized monitoring for:

* Pipeline Health
* DAG Execution Tracking
* Task Execution Monitoring
* SLA Compliance Monitoring
* Alert Management
* Runtime Analytics
* DataOps KPIs

---

## Problem Statement

Modern organizations operate hundreds of data pipelines that continuously move and transform data across systems.

Without proper monitoring, organizations face challenges such as:

* Pipeline failures
* Long-running jobs
* Missed SLAs
* Operational blind spots
* Delayed issue detection
* Increased downtime

PipelineGuard addresses these challenges by providing a centralized monitoring and observability solution for enterprise data pipelines.

---

## Architecture

text
Data Sources (CSV Datasets)
            │
            ▼
PostgreSQL Warehouse
            │
            ▼
FastAPI Backend
            │
            ▼
REST APIs
            │
            ▼
React Dashboard


---

## Features

### Dashboard

* Total Pipelines
* Active Pipelines
* Success Rate
* Total Runs
* Open Alerts
* SLA Breaches

### Runtime Analytics

* Runtime Trend Visualization
* Historical Pipeline Performance Analysis

### Pipeline Monitoring

* DAG Inventory
* Owner Information
* Schedule Tracking
* SLA Configuration

### Alert Center

* Alert Severity Tracking
* Alert Status Monitoring
* Alert History

### SLA Monitoring

* SLA Breach Tracking
* Delay Analysis
* Critical Breach Identification

---

## Dataset Statistics

| Dataset      | Records |
| ------------ | ------- |
| DAGs         | 50      |
| DAG Runs     | 10,000  |
| Task Runs    | 100,000 |
| SLA Breaches | 500     |
| Alerts       | 1,000   |

---

## Technology Stack

### Backend

* FastAPI
* SQLAlchemy
* PostgreSQL
* Python

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* Recharts

### Infrastructure

* Docker
* Docker Compose

---

## API Endpoints

### Dashboard

* GET /dashboard/overview
* GET /dashboard/runtime-trends
* GET /dashboard/top-failing-pipelines
* GET /dashboard/alert-summary

### Pipelines

* GET /pipelines

### Alerts

* GET /alerts

### SLA Monitoring

* GET /sla-breaches

---

## Project Structure

text
pipelineguard/

├── backend/
│   ├── app/
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── Dockerfile
│
├── database/
│   ├── schema/
│   └── loaders/
│
├── data/
│   └── raw/
│
├── docker-compose.yml
│
└── README.md


---

## Running Locally

### Clone Repository

bash
git clone <repository-url>
cd pipelineguard


### Start Services

bash
docker compose up -d


### Backend

text
http://localhost:8002/docs


### Frontend

text
http://localhost:5173


---

## Screenshots

Add screenshots from:

* Dashboard
* Pipelines Page
* Alerts Page
* SLA Monitoring Page

inside:

text
docs/screenshots/


---

## Resume Description

PipelineGuard – Data Pipeline Monitoring & Observability Platform

* Built a full-stack DataOps monitoring platform using FastAPI, PostgreSQL, React, Tailwind CSS, and Docker.
* Developed REST APIs to monitor pipeline execution history, SLA breaches, alert severity, runtime analytics, and pipeline health.
* Designed interactive dashboards with KPI monitoring, failure analysis, alert tracking, and runtime trend visualizations.
* Processed and analyzed 100,000+ task execution records and 10,000+ pipeline run records stored in PostgreSQL.
* Containerized the complete application using Docker Compose for reproducible deployment.

---

## Future Enhancements

* Airflow Integration
* Real-Time Monitoring
* Email Notifications
* Incident Management
* Role-Based Access Control
* Data Quality Monitoring
* Lineage Tracking
* Enterprise Observability Features

