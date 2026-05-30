import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import PageHeader from "../../components/PageHeader";
import FormField from "../../components/FormField";
import FormActions from "../../components/FormActions";

const empty = { name: "", email: "", phone: "", company: "" };

export default function ClientForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  useEffect(() => {
    if (isEdit) api.get(`/clients/${id}`).then((r) => setForm(r.data));
  }, [id]);

  function validate() {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required.";
    if (!form.email.trim())   e.email   = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email format.";
    if (!form.phone.trim())   e.phone   = "Phone is required.";
    if (!form.company.trim()) e.company = "Company is required.";
    return e;
  }

  async function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSaving(true);
    isEdit ? await api.put(`/clients/${id}`, form) : await api.post("/clients", form);
    navigate("/clients");
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  const inputClass = (field) =>
    `w-full border rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 ${
      errors[field] ? "border-red-400" : "border-gray-300"
    }`;

  return (
    <div className="max-w-lg">
      <PageHeader title={isEdit ? "Edit Client" : "New Client"} />
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        {[
          { field: "name",    label: "Name",    type: "text"  },
          { field: "email",   label: "Email",   type: "email" },
          { field: "phone",   label: "Phone",   type: "text"  },
          { field: "company", label: "Company", type: "text"  },
        ].map(({ field, label, type }) => (
          <FormField key={field} label={label} error={errors[field]}>
            <input
              type={type}
              value={form[field]}
              onChange={(e) => handleChange(field, e.target.value)}
              className={inputClass(field)}
            />
          </FormField>
        ))}
        <FormActions saving={saving} onCancel={() => navigate("/clients")} />
      </div>
    </div>
  );
}