import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import PageHeader from "../../components/PageHeader";
import SearchInput from "../../components/SearchInput";
import DataTable from "../../components/DataTable";
import ActionButtons from "../../components/ActionButtons";
import ConfirmDialog from "../../components/ConfirmDialog";

export default function ClientList() {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { fetchClients(); }, []);

  async function fetchClients() {
    const res = await api.get("/clients");
    setClients(res.data);
    setLoading(false);
  }

  async function handleDelete() {
    await api.delete(`/clients/${deleteId}`);
    setDeleteId(null);
    fetchClients();
  }

  const filtered = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="text-sm text-gray-400">Loading...</p>;

  return (
    <div>
      <PageHeader
        title="Clients"
        buttonLabel="+ Add Client"
        onButtonClick={() => navigate("/clients/new")}
      />
      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search by name, email, or company..."
      />
      <DataTable headers={["Name", "Email", "Phone", "Company", "Actions"]} empty="No clients found.">
        {filtered.map((c) => (
          <tr key={c.clientID} className="hover:bg-gray-50">
            <td className="px-4 py-3 font-medium text-gray-800">{c.name}</td>
            <td className="px-4 py-3 text-gray-600">{c.email}</td>
            <td className="px-4 py-3 text-gray-600">{c.phone}</td>
            <td className="px-4 py-3 text-gray-600">{c.company}</td>
            <ActionButtons
              onEdit={() => navigate(`/clients/edit/${c.clientID}`)}
              onDelete={() => setDeleteId(c.clientID)}
            />
          </tr>
        ))}
      </DataTable>

      {deleteId && (
        <ConfirmDialog
          message="Are you sure you want to delete this client?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}