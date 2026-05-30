export default function ActionButtons({ onEdit, onDelete }) {
  return (
    <td className="px-4 py-3 flex gap-2">
      <button
        onClick={onEdit}
        className="px-3 py-1 text-xs rounded border border-gray-300 text-gray-600 hover:bg-gray-100"
      >
        Edit
      </button>
      <button
        onClick={onDelete}
        className="px-3 py-1 text-xs rounded border border-red-200 text-red-600 hover:bg-red-50"
      >
        Delete
      </button>
    </td>
  );
}