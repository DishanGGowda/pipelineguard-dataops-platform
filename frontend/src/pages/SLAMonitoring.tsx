import { useEffect, useState } from "react";
import api from "../services/api";

export default function SLAMonitoring() {
  const [breaches, setBreaches] = useState<any[]>([]);

  useEffect(() => {
    api.get("/sla-breaches").then((res) => {
      setBreaches(res.data);
    });
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        SLA Monitoring
      </h1>

      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left py-3">Breach ID</th>
            <th className="text-left py-3">DAG ID</th>
            <th className="text-left py-3">Delay Minutes</th>
            <th className="text-left py-3">Severity</th>
          </tr>
        </thead>

        <tbody>
          {breaches.map((b) => (
            <tr
              key={b.breach_id}
              className="border-b border-slate-800"
            >
              <td>{b.breach_id}</td>
              <td>{b.dag_id}</td>
              <td>{b.delay_minutes}</td>
              <td>{b.severity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}