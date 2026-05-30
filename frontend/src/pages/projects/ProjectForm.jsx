import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";

const empty = {
  name: "", description: "", startDate: "", deadline: "",
  status: "Planning", priority: "Medium", clientID: "",
};

const statusOptions   = ["Planning", "InProgress", "OnHold", "Completed"];
const priorityOptions = ["Low", "Medium", "High", "Critical"];

export default function ProjectForm() {
  const [form, setForm]     = useState(empty);
  const [clients, setClients] = useState([]);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  useEffect(() => {
    api.get("/clients").then((r) => setClients(r.data));
    if (isEdit) {
      api.get(`/projects/${id}`).then((r) => {
        const p = r.data;
        setForm({
          name:        p.name,
          description: p.description,
          startDate:   p.startDate.slice(0, 10),
          deadline:    p.deadline.slice(0, 10),
          status:      p.status,
          priority:    p.priority,
          clientID:    p.clientID,
        });
      });
    }
  }, [id]);

  function validate() {
    const e = {};
    if (!form.name.trim())        e.name        = "Name is required.";
    if (!form.description.trim()) e.description = "Description is required.";
    if (!form.startDate)          e.startDate   = "Start date is required.";
    if (!form.deadline)           e.deadline    = "Deadline is required.";
    if (!form.clientID)           e.clientID    = "Client is required.";
    if (form.startDate && form.deadline && form.deadline < form.startDate)
      e.deadline = "Deadline must be after start date.";
    return e;
  }

  async function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSaving(true);
    const payload = { ...form, clientID: Number(form.clientID) };
    if (isEdit) {
      await api.put(`/projects/${id}`, payload);
    } else {
      await api.post("/projects", payload);
    }
    navigate("/projects");
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEdit ? "Edit Project" : "New Project"}
      </h1>

      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text" value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 ${errors.name ? "border-red-400" : "border-gray-300"}`}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            rows={3} value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 resize-none ${errors.description ? "border-red-400" : "border-gray-300"}`}
          />
          {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <input
              type="date" value={form.startDate}
              onChange={(e) => handleChange("startDate", e.target.value)}
              className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 ${errors.startDate ? "border-red-400" : "border-gray-300"}`}
            />
            {errors.startDate && <p className="text-xs text-red-500 mt-1">{errors.startDate}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
            <input
              type="date" value={form.deadline}
              onChange={(e) => handleChange("deadline", e.target.value)}
              className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 ${errors.deadline ? "border-red-400" : "border-gray-300"}`}
            />
            {errors.deadline && <p className="text-xs text-red-500 mt-1">{errors.deadline}</p>}
          </div>
        </div>

        {/* Status & Priority */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={form.status}
              onChange={(e) => handleChange("status", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            >
              {statusOptions.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <select
              value={form.priority}
              onChange={(e) => handleChange("priority", e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300"
            >
              {priorityOptions.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>

        {/* Client */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
          <select
            value={form.clientID}
            onChange={(e) => handleChange("clientID", e.target.value)}
            className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 ${errors.clientID ? "border-red-400" : "border-gray-300"}`}
          >
            <option value="">Select a client</option>
            {clients.map((c) => (
              <option key={c.clientID} value={c.clientID}>{c.name}</option>
            ))}
          </select>
          {errors.clientID && <p className="text-xs text-red-500 mt-1">{errors.clientID}</p>}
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
            onClick={() => navigate("/projects")}
            className="px-5 py-2 text-sm rounded border border-gray-300 text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}