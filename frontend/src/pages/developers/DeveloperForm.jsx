import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";

const empty = { name: "", email: "", position: "" };

export default function DeveloperForm() {
  const [form, setForm]     = useState(empty);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) {
      api.get(`/developers/${id}`).then((r) => setForm(r.data));
    }
  }, [id]);

  function validate() {
    const e = {};
    if (!form.name.trim())     e.name     = "Name is required.";
    if (!form.email.trim())    e.email    = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email format.";
    if (!form.position.trim()) e.position = "Position is required.";
    return e;
  }

  async function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSaving(true);
    if (isEdit) {
      await api.put(`/developers/${id}`, form);
    } else {
      await api.post("/developers", form);
    }
    navigate("/developers");
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEdit ? "Edit Developer" : "New Developer"}
      </h1>

      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        {[
          { field: "name",     label: "Name",     type: "text"  },
          { field: "email",    label: "Email",    type: "email" },
          { field: "position", label: "Position", type: "text"  },
        ].map(({ field, label, type }) => (
          <div key={field}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input
              type={type}
              value={form[field]}
              onChange={(e) => handleChange(field, e.target.value)}
              className={`w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 ${
                errors[field] ? "border-red-400" : "border-gray-300"
              }`}
            />
            {errors[field] && (
              <p className="text-xs text-red-500 mt-1">{errors[field]}</p>
            )}
          </div>
        ))}

        <div className="flex gap-3 pt-2">
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="px-5 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
          <button
            onClick={() => navigate("/developers")}
            className="px-5 py-2 text-sm rounded border border-gray-300 text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}