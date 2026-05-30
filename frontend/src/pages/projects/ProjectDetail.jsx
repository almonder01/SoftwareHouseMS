import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";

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

export default function ProjectDetail() {
  const [project, setProject]         = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading]         = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => { fetchData(); }, [id]);

  async function fetchData() {
    const [projRes, assignRes] = await Promise.all([
      api.get(`/projects/${id}`),
      api.get("/projectassignments"),
    ]);
    setProject(projRes.data);
    setAssignments(assignRes.data.filter((a) => a.projectID === Number(id)));
    setLoading(false);
  }

  if (loading) return <p className="text-sm text-gray-400">Loading...</p>;
  if (!project) return <p className="text-sm text-gray-400">Project not found.</p>;

  const isOverdue = new Date(project.deadline) < new Date() && project.status !== "Completed";

  return (
    <div className="space-y-6 max-w-3xl">

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <button
            onClick={() => navigate("/projects")}
            className="text-xs text-gray-400 hover:text-gray-600 mb-2 block"
          >
            ← Back to Projects
          </button>
          <h1 className="text-2xl font-bold text-gray-800">{project.name}</h1>
          <p className="text-sm text-gray-500 mt-1">{project.description}</p>
        </div>
        <button
          onClick={() => navigate(`/projects/edit/${id}`)}
          className="px-4 py-2 text-sm border border-gray-300 rounded text-gray-600 hover:bg-gray-50"
        >
          Edit
        </button>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-400 mb-1">Status</p>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[project.status]}`}>
            {project.status}
          </span>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-400 mb-1">Priority</p>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[project.priority]}`}>
            {project.priority}
          </span>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-400 mb-1">Start Date</p>
          <p className="text-sm font-medium text-gray-700">
            {new Date(project.startDate).toLocaleDateString()}
          </p>
        </div>
        <div className={`border rounded-lg p-4 ${isOverdue ? "bg-red-50 border-red-200" : "bg-white border-gray-200"}`}>
          <p className="text-xs text-gray-400 mb-1">Deadline</p>
          <p className={`text-sm font-medium ${isOverdue ? "text-red-600" : "text-gray-700"}`}>
            {new Date(project.deadline).toLocaleDateString()}
            {isOverdue && <span className="ml-1 text-xs">(Overdue)</span>}
          </p>
        </div>
      </div>

      {/* Client */}
      <div className="bg-white border border-gray-200 rounded-lg p-5">
        <p className="text-xs text-gray-400 mb-1">Client</p>
        <p className="text-sm font-medium text-gray-800">{project.clientName}</p>
      </div>

      {/* Assigned Developers */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-gray-700">
            Assigned Developers
            <span className="ml-2 text-sm font-normal text-gray-400">({assignments.length})</span>
          </h2>
          <button
            onClick={() => navigate("/assignments/new")}
            className="text-xs text-blue-600 hover:underline"
          >
            + Add Assignment
          </button>
        </div>

        {assignments.length === 0 ? (
          <p className="text-sm text-gray-400">No developers assigned yet.</p>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {["Developer", "Role", "Assigned Date"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-gray-500 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {assignments.map((a) => (
                  <tr key={a.assignmentID} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{a.developerName}</td>
                    <td className="px-4 py-3 text-gray-600">{a.role}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {new Date(a.assignedDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}