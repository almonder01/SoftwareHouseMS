import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import PageHeader from "../../components/PageHeader";
import SearchInput from "../../components/SearchInput";
import DataTable from "../../components/DataTable";
import ActionButtons from "../../components/ActionButtons";
import ConfirmDialog from "../../components/ConfirmDialog";

export default function AssignmentList() {
  const [assignments, setAssignments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { fetchAssignments(); }, []);

  async function fetchAssignments() {
    const res = await api.get("/projectassignments");
    setAssignments(res.data);
    setLoading(false);
  }

  async function handleDelete() {
    await api.delete(`/projectassignments/${deleteId}`);
    setDeleteId(null);
    fetchAssignments();
  }

  const filtered = assignments.filter((a) =>
    a.developerName.toLowerCase().includes(search.toLowerCase()) ||
    a.projectName.toLowerCase().includes(search.toLowerCase()) ||
    a.role.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="text-sm text-gray-400">Loading...</p>;

  return (
    <div>
      <PageHeader
        title="Assignments"
        buttonLabel="+ Add Assignment"
        onButtonClick={() => navigate("/assignments/new")}
      />
      <SearchInput
        value={search}
        onChange={setSearch}
        placeholder="Search by developer, project, or role..."
      />
      <DataTable headers={["Developer", "Project", "Role", "Assigned Date", "Actions"]} empty="No assignments found.">
        {filtered.map((a) => (
          <tr key={a.assignmentID} className="hover:bg-gray-50">
            <td className="px-4 py-3 font-medium text-gray-800">{a.developerName}</td>
            <td className="px-4 py-3 text-gray-600">{a.projectName}</td>
            <td className="px-4 py-3 text-gray-600">{a.role}</td>
            <td className="px-4 py-3 text-gray-600">
              {new Date(a.assignedDate).toLocaleDateString()}
            </td>
            <ActionButtons
              onEdit={() => navigate(`/assignments/edit/${a.assignmentID}`)}
              onDelete={() => setDeleteId(a.assignmentID)}
            />
          </tr>
        ))}
      </DataTable>

      {deleteId && (
        <ConfirmDialog
          message="Are you sure you want to delete this assignment?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  );
}