import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Pipelines from "./pages/Pipelines";
import Alerts from "./pages/Alerts";
import SLAMonitoring from "./pages/SLAMonitoring";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-white flex">
        <Sidebar />

        <main className="flex-1 p-8 overflow-auto">
          <Routes>
            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/pipelines"
              element={<Pipelines />}
            />

            <Route
              path="/alerts"
              element={<Alerts />}
            />

            <Route
              path="/sla"
              element={<SLAMonitoring />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;