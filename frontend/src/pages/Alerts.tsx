import { useEffect, useState } from "react";
import api from "../services/api";

export default function Alerts() {
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    api.get("/alerts").then((res) => {
      setAlerts(res.data);
    });
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Alerts
      </h1>

      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left py-3">Alert ID</th>
            <th className="text-left py-3">Type</th>
            <th className="text-left py-3">Severity</th>
            <th className="text-left py-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {alerts.map((a) => (
            <tr
              key={a.alert_id}
              className="border-b border-slate-800"
            >
              <td>{a.alert_id}</td>
              <td>{a.alert_type}</td>
              <td>{a.severity}</td>
              <td>{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}