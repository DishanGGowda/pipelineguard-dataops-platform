import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6">
      <h1 className="text-2xl font-bold mb-8">
        PipelineGuard
      </h1>

      <nav className="space-y-4">
        <Link
          to="/"
          className="block text-white hover:text-blue-400"
        >
          Dashboard
        </Link>

        <Link
          to="/pipelines"
          className="block text-slate-400 hover:text-blue-400"
        >
          Pipelines
        </Link>

        <Link
          to="/alerts"
          className="block text-slate-400 hover:text-blue-400"
        >
          Alerts
        </Link>

        <Link
          to="/sla"
          className="block text-slate-400 hover:text-blue-400"
        >
          SLA Monitoring
        </Link>
      </nav>
    </aside>
  );
}