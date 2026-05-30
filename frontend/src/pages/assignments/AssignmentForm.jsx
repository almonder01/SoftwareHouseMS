import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";

const empty = { projectID: "", developerID: "", assignedDate: "", role: "" };

export default function AssignmentForm() {
  const [form, setForm] = useState(empty);
  const [projects, setProjects] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  useEffect(() => {
    api.get("/projects").then((r) => setProjects(r.data));
    api.get("/developers").then((r) => setDevelopers(r.data));
    if (isEdit) {
      api.get(`/projectassignments/${id}`).then((r) => {
        const a = r.data;
        setForm({
          projectID: a.projectID,
          developerID: a.developerID,
          assignedDate: a.assignedDate.slice(0, 10),
          role: a.role,
        });
      });
    }
  }, [id]);

  function validate() {
    const e = {};
    if (!form.projectID) e.projectID = "Project is required.";
    if (!form.developerID) e.developerID = "Developer is required.";
    if (!form.assignedDate) e.assignedDate = "Assigned date is required.";
    if (!form.role.trim()) e.role = "Role is required.";
    return e;
  }

  async function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        projectID: Number(form.projectID),
        developerID: Number(form.developerID),
      };
      if (isEdit) {
        await api.put(`/projectassignments/${id}`, payload);
      } else {
        await api.post("/projectassignments", payload);
      }
      navigate("/assignments");
    } catch (err) {
      const msg = err.response?.data?.message ?? "Something went wrong.";
      setErrors({ general: msg });
      setSaving(false);
    }
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEdit ? "Edit Assignment" : "New Assignment"}
      </h1>

      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        {errors.general && (
          <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-600">
            {errors.general}
          </div>
        )}

        {/* Project */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Project</label>
          <select
            value={form.projectID}
            onChange={(e) => handleChange("projectID", e.target.value)}
            className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 ${errors.projectID ? "border-red-400" : "border-gray-300"
              }`}
          >
            <option value="">Select a project</option>
            {projects.map((p) => (
              <option key={p.projectID} value={p.projectID}>{p.name}</option>
            ))}
          </select>
          {errors.projectID && <p className="text-xs text-red-500 mt-1">{errors.projectID}</p>}
        </div>

        {/* Developer */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Developer</label>
          <select
            value={form.developerID}
            onChange={(e) => handleChange("developerID", e.target.value)}
            className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 ${errors.developerID ? "border-red-400" : "border-gray-300"
              }`}
          >
            <option value="">Select a developer</option>
            {developers.map((d) => (
              <option key={d.developerID} value={d.developerID}>{d.name}</option>
            ))}
          </select>
          {errors.developerID && <p className="text-xs text-red-500 mt-1">{errors.developerID}</p>}
        </div>

        {/* Assigned Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Date</label>
          <input
            type="date"
            value={form.assignedDate}
            onChange={(e) => handleChange("assignedDate", e.target.value)}
            className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 ${errors.assignedDate ? "border-red-400" : "border-gray-300"
              }`}
          />
          {errors.assignedDate && <p className="text-xs text-red-500 mt-1">{errors.assignedDate}</p>}
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <input
            type="text"
            value={form.role}
            onChange={(e) => handleChange("role", e.target.value)}
            placeholder="e.g. Frontend Developer, Tech Lead"
            className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 ${errors.role ? "border-red-400" : "border-gray-300"
              }`}
          />
          {errors.role && <p className="text-xs text-red-500 mt-1">{errors.role}</p>}
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="px-5 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
          <button
            onClick={() => navigate("/assignments")}
            className="px-5 py-2 text-sm rounded border border-gray-300 text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}