import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Dashboard() {

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { fetchStats(); }, []);

  async function fetchStats() {
    try {
      setError(false);
      const [clients, projects, developers, assignments] = await Promise.all([
        api.get("/clients"),
        api.get("/projects"),
        api.get("/developers"),
        api.get("/projectassignments"),
      ]);

      const today = new Date();
      const activeProjects = projects.data.filter((p) => p.status === "InProgress");
      const overdueProjects = projects.data.filter((p) => new Date(p.deadline) < today && p.status !== "Completed");
      const assignedDevIds = new Set(assignments.data.map((a) => a.developerID));
      const unassignedDevs = developers.data.filter((d) => !assignedDevIds.has(d.developerID));

      setStats({
        totalClients: clients.data.length,
        totalProjects: projects.data.length,
        totalDevelopers: developers.data.length,
        totalAssignments: assignments.data.length,
        activeProjects: activeProjects.length,
        overdueProjects: overdueProjects.length,
        unassignedDevs: unassignedDevs.length,
        recentProjects: projects.data.slice(-5).reverse(),
      });
    } catch (err) {

      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }


  if (loading) {
    return (
      <div className="space-y-8 animate-pulse p-2">
        <div className="h-12 bg-slate-200 rounded-xl w-1/4"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => <div key={i} className="h-28 bg-slate-200 rounded-2xl"></div>)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-6 bg-red-50/50 rounded-2xl border border-red-100 max-w-md mx-auto mt-12 text-center">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-3">
          <span className="text-red-600 font-bold text-xl">!</span>
        </div>
        <p className="text-sm font-semibold text-red-700">Failed to load dashboard data.</p>
        <p className="text-xs text-red-500 mt-1">Please check your connection or API server and try again.</p>
        <button
          onClick={() => { setLoading(true); fetchStats(); }}
          className="mt-4 px-4 py-2 bg-white border border-red-200 text-red-700 rounded-xl text-xs font-bold hover:bg-red-50 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }


  const projectProgress = stats.totalProjects > 0 ? Math.round((stats.activeProjects / stats.totalProjects) * 100) : 0;
  const overdueProgress = stats.totalProjects > 0 ? Math.round((stats.overdueProjects / stats.totalProjects) * 100) : 0;
  const unassignedDevsProgress = stats.totalDevelopers > 0 ? Math.round((stats.unassignedDevs / stats.totalDevelopers) * 100) : 0;

  const topCards = [
    { label: "Total Clients", value: stats.totalClients, color: "blue", path: "/clients", desc: "Active accounts" },
    { label: "Total Projects", value: stats.totalProjects, color: "indigo", path: "/projects", desc: "Managed pipelines" },
    { label: "Available Devs", value: stats.totalDevelopers, color: "violet", path: "/developers", desc: "Tech talent pool" },
    { label: "Assignments", value: stats.totalAssignments, color: "sky", path: "/assignments", desc: "Active allocations" },
  ];

  const colorMap = {
    blue: { bg: "bg-blue-500/10", text: "text-blue-600", border: "hover:border-blue-500/50" },
    indigo: { bg: "bg-indigo-500/10", text: "text-indigo-600", border: "hover:border-indigo-500/50" },
    violet: { bg: "bg-violet-500/10", text: "text-violet-600", border: "hover:border-violet-500/50" },
    sky: { bg: "bg-sky-500/10", text: "text-sky-600", border: "hover:border-sky-500/50" },
  };

  const statusColors = {
    Planning: "bg-slate-100 text-slate-700 font-medium ring-1 ring-slate-600/10",
    InProgress: "bg-blue-50 text-blue-700 font-medium ring-1 ring-blue-600/10",
    OnHold: "bg-yellow-50 text-yellow-700 font-medium ring-1 ring-yellow-600/10",
    Completed: "bg-green-50 text-green-700 font-medium ring-1 ring-green-600/20",
  };

  const priorityColors = {
    Low: "bg-slate-100 text-slate-600",
    Medium: "bg-blue-50 text-blue-600 ring-1 ring-blue-500/10",
    High: "bg-orange-50 text-orange-600 ring-1 ring-orange-500/10",
    Critical: "bg-red-50 text-red-600 ring-1 ring-red-500/10",
  };

  return (
    <div className="space-y-8 p-2 max-w-[1600px] mx-auto">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Overview</h1>
          <p className="text-sm font-medium text-slate-500 mt-1">Software House Workspace Insight</p>
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {topCards.map((s) => {
          const c = colorMap[s.color];
          return (
            <div
              key={s.label}
              onClick={() => navigate(s.path)}
              className={`bg-white border border-slate-200/60 p-6 rounded-2xl cursor-pointer shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 group ${c.border}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-slate-500 transition-colors">{s.label}</span>
                <span className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm ${c.bg} ${c.text}`}>#</span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-black tracking-tight text-slate-900">{s.value}</span>
                <span className="text-xs text-slate-400 font-medium">{s.desc}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Table Deliverables */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Recent Deliverables</h2>
              <p className="text-xs text-slate-400">Monitor live activity updates</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50/70 border-b border-slate-200/60 text-slate-500 font-bold">
                  <tr>
                    {["Project Name", "Client", "Status", "Priority", "Timeline"].map((h) => (
                      <th key={h} className="px-6 py-4 text-xs uppercase tracking-wider text-slate-400 font-bold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {stats.recentProjects.map((p) => (
                    <tr key={p.projectID} className="hover:bg-slate-50/40 transition-colors group">
                      <td
                        className="px-6 py-4 font-bold text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer"
                        onClick={() => navigate(`/projects/${p.projectID}`)}
                      >
                        {p.name}
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-semibold">{p.clientName}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-lg text-xs tracking-wide ${statusColors[p.status]}`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-lg text-xs tracking-wide ${priorityColors[p.priority]}`}>
                          {p.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-400 font-medium text-xs">
                        {new Date(p.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* System Pulse Panel */}
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">System Pulse</h2>
            <p className="text-xs text-slate-400">Real-time risk & capacity metrics</p>
          </div>

          <div className="bg-white border border-slate-200/70 rounded-2xl p-6 shadow-sm space-y-6">

            <div className="space-y-2" onClick={() => navigate("/projects")}>
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-slate-600">Active Load</span>
                <span className="font-bold text-blue-600">{stats.activeProjects} Active</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: `${projectProgress}%` }}></div>
              </div>
            </div>

            <div className="space-y-2" onClick={() => navigate("/projects")}>
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-slate-600">Overdue Risk</span>
                <span className={`font-bold ${stats.overdueProjects > 0 ? "text-red-500" : "text-slate-400"}`}>{stats.overdueProjects} Overdue</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-red-500 h-full rounded-full" style={{ width: `${overdueProgress}%` }}></div>
              </div>
            </div>

            <div className="space-y-2" onClick={() => navigate("/developers")}>
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-slate-600">Bench Capacity</span>
                <span className="font-bold text-yellow-600">{stats.unassignedDevs} Available</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-yellow-500 h-full rounded-full" style={{ width: `${unassignedDevsProgress}%` }}></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}