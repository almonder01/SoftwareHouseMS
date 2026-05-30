import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import PageHeader from "../../components/PageHeader";
import SearchInput from "../../components/SearchInput";
import DataTable from "../../components/DataTable";
import ActionButtons from "../../components/ActionButtons";
import ConfirmDialog from "../../components/ConfirmDialog";

export default function DeveloperList() {
  const [developers, setDevelopers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { fetchDevelopers(); }, []);

  async function fetchDevelopers() {
    const res = await api.get("/developers");
    setDevelopers(res.data);
    setLoading(false);
  }

  async function handleDelete() {
    await api.delete(`/developers/${deleteId}`);
    setDeleteId(null);
    fetchDevelopers();
  }

  const filtered = developers.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.email.toLowerCase().includes(search.toLowerCase()) ||
    d.position.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="text-sm text-gray-400">Loading...</p>;

  return (
    <div>
      <PageHeader
        title="Developers"
        buttonLabel="+ Add Developer"
        onButtonClick={() => navigate("/developers/new")}
      />
      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search by name, email, or position..."
      />
      <DataTable headers={["Name", "Email", "Position", "Actions"]} empty="No developers found.">
        {filtered.map((d) => (
          <tr key={d.developerID} className="hover:bg-gray-50">
            <td className="px-4 py-3 font-medium text-gray-800">{d.name}</td>
            <td className="px-4 py-3 text-gray-600">{d.email}</td>
            <td className="px-4 py-3 text-gray-600">{d.position}</td>
            <ActionButtons
              onEdit={() => navigate(`/developers/edit/${d.developerID}`)}
              onDelete={() => setDeleteId(d.developerID)}
            />
          </tr>
        ))}
      </DataTable>

      {deleteId && (
        <ConfirmDialog
          message="Are you sure you want to delete this developer?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}