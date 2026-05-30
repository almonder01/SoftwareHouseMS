import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import PageHeader from "../../components/PageHeader";
import SearchInput from "../../components/SearchInput";
import DataTable from "../../components/DataTable";
import ActionButtons from "../../components/ActionButtons";
import ConfirmDialog from "../../components/ConfirmDialog";

const statusColors = {
  Planning:   "bg-gray-100 text-gray-600",
  InProgress: "bg-blue-100 text-blue-700",
  OnHold:     "bg-yellow-100 text-yellow-700",
  Completed:  "bg-green-100 text-green-700",
};

const priorityColors = {
  Low:      "bg-gray-100 text-gray-500",
  Medium:   "bg-blue-100 text-blue-600",
  High:     "bg-orange-100 text-orange-600",
  Critical: "bg-red-100 text-red-600",
};

const STATUS_FILTERS = ["All", "Planning", "InProgress", "OnHold", "Completed"];

export default function ProjectList() {
  const [projects, setProjects]     = useState([]);
  const [search, setSearch]         = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading]       = useState(true);
  const [deleteId, setDeleteId]     = useState(null);
  const navigate = useNavigate();

  useEffect(() => { fetchProjects(); }, []);

  async function fetchProjects() {
    const res = await api.get("/projects");
    setProjects(res.data);
    setLoading(false);
  }

  async function handleDelete() {
    await api.delete(`/projects/${deleteId}`);
    setDeleteId(null);
    fetchProjects();
  }

  const filtered = projects
    .filter((p) => statusFilter === "All" || p.status === statusFilter)
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.clientName.toLowerCase().includes(search.toLowerCase()) ||
      p.status.toLowerCase().includes(search.toLowerCase())
    );

  if (loading) return <p className="text-sm text-gray-400">Loading...</p>;

  return (
    <div>
      <PageHeader
        title="Projects"
        buttonLabel="+ Add Project"
        onButtonClick={() => navigate("/projects/new")}
      />

      {/* Status Filter Buttons */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 text-xs rounded-full font-medium border transition-colors ${
              statusFilter === s
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
            }`}
          >
            {s}
            <span className="ml-1.5 opacity-70">
              {s === "All"
                ? projects.length
                : projects.filter((p) => p.status === s).length}
            </span>
          </button>
        ))}
      </div>

      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search by name, client, or status..."
      />

      <DataTable
        headers={["Name", "Client", "Status", "Priority", "Deadline", "Actions"]}
        empty="No projects found."
      >
        {filtered.map((p) => (
          <tr key={p.projectID} className="hover:bg-gray-50">
            <td
              className="px-4 py-3 font-medium text-gray-800 cursor-pointer hover:text-blue-600"
              onClick={() => navigate(`/projects/${p.projectID}`)}
            >
              {p.name}
            </td>
            <td className="px-4 py-3 text-gray-600">{p.clientName}</td>
            <td className="px-4 py-3">
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[p.status] ?? "bg-gray-100 text-gray-600"}`}>
                {p.status}
              </span>
            </td>
            <td className="px-4 py-3">
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[p.priority] ?? "bg-gray-100 text-gray-500"}`}>
                {p.priority}
              </span>
            </td>
            <td className="px-4 py-3 text-gray-600">
              {new Date(p.deadline).toLocaleDateString()}
            </td>
            <ActionButtons
              onEdit={() => navigate(`/projects/edit/${p.projectID}`)}
              onDelete={() => setDeleteId(p.projectID)}
            />
          </tr>
        ))}
      </DataTable>

      {deleteId && (
        <ConfirmDialog
          message="Are you sure you want to delete this project?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}