import { useEffect, useState } from "react";
import api from "../services/api";

export default function Pipelines() {
  const [pipelines, setPipelines] = useState<any[]>([]);

  useEffect(() => {
    api.get("/pipelines").then((res) => {
      setPipelines(res.data);
    });
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Pipelines
      </h1>

      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left py-3">DAG ID</th>
            <th className="text-left py-3">Name</th>
            <th className="text-left py-3">Owner</th>
            <th className="text-left py-3">Schedule</th>
            <th className="text-left py-3">SLA</th>
          </tr>
        </thead>

        <tbody>
          {pipelines.map((p) => (
            <tr
              key={p.dag_id}
              className="border-b border-slate-800"
            >
              <td>{p.dag_id}</td>
              <td>{p.dag_name}</td>
              <td>{p.owner}</td>
              <td>{p.schedule}</td>
              <td>{p.sla_minutes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}