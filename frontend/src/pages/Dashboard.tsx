import { useEffect, useState } from "react";
import api from "../services/api";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Card({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
      <p className="text-slate-400 text-sm">{title}</p>
      <h2 className="text-3xl font-bold mt-3">{value}</h2>
    </div>
  );
}

export default function Dashboard() {
  const [overview, setOverview] = useState<any>(null);
  const [runtimeData, setRuntimeData] = useState<any[]>([]);
  const [alertData, setAlertData] = useState<any[]>([]);
  const [failingPipelines, setFailingPipelines] = useState<any[]>([]);
  const [recentAlerts, setRecentAlerts] = useState<any[]>([]);

  useEffect(() => {
    api.get("/dashboard/overview").then((res) => {
      setOverview(res.data);
    });

    api.get("/dashboard/runtime-trends").then((res) => {
      setRuntimeData(res.data.slice(0, 30));
    });

    api.get("/dashboard/alert-summary").then((res) => {
      setAlertData(res.data);
    });

    api.get("/dashboard/top-failing-pipelines").then((res) => {
      setFailingPipelines(res.data);
    });

    api.get("/alerts").then((res) => {
      setRecentAlerts(res.data.slice(0, 10));
    });
  }, []);

  if (!overview) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          PipelineGuard Dashboard
        </h1>

        <p className="text-slate-400 mt-2">
          Enterprise Data Pipeline Monitoring Platform
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-10">
        <Card
          title="Total Pipelines"
          value={overview.total_pipelines}
        />

        <Card
          title="Success Rate"
          value={`${overview.success_rate}%`}
        />

        <Card
          title="Open Alerts"
          value={overview.open_alerts}
        />

        <Card
          title="Total Runs"
          value={overview.total_runs}
        />

        <Card
          title="SLA Breaches"
          value={overview.sla_breaches}
        />

        <Card
          title="Active Pipelines"
          value={overview.active_pipelines}
        />
      </div>

      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mb-8">
        <h2 className="text-xl font-semibold mb-4">
          Runtime Trend
        </h2>

        <div className="w-full h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={runtimeData}>
              <XAxis dataKey="execution_date" hide />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="avg_runtime"
                stroke="#60a5fa"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mb-8">
        <h2 className="text-xl font-semibold mb-4">
          Alert Severity Distribution
        </h2>

        <div className="w-full h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={alertData}
                dataKey="total_alerts"
                nameKey="severity"
                outerRadius={120}
                label
              >
                {alertData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={
                      [
                        "#3b82f6",
                        "#22c55e",
                        "#f59e0b",
                        "#ef4444",
                      ][index % 4]
                    }
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mb-8">
        <h2 className="text-xl font-semibold mb-4">
          Top Failing Pipelines
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3">DAG ID</th>
              <th className="text-left py-3">Failure Count</th>
            </tr>
          </thead>

          <tbody>
            {failingPipelines.map((row) => (
              <tr
                key={row.dag_id}
                className="border-b border-slate-800"
              >
                <td className="py-3">{row.dag_id}</td>
                <td className="py-3">{row.failure_count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
        <h2 className="text-xl font-semibold mb-4">
          Recent Alerts
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3">Alert ID</th>
              <th className="text-left py-3">Type</th>
              <th className="text-left py-3">Severity</th>
              <th className="text-left py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {recentAlerts.map((alert) => (
              <tr
                key={alert.alert_id}
                className="border-b border-slate-800"
              >
                <td className="py-3">{alert.alert_id}</td>
                <td className="py-3">{alert.alert_type}</td>
                <td className="py-3">{alert.severity}</td>
                <td className="py-3">{alert.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}