export default function FormActions({ onCancel, saving }) {
  return (
    <div className="flex gap-3 pt-2">
      <button
        onClick={onCancel}
        className="px-5 py-2 text-sm rounded border border-gray-300 text-gray-600 hover:bg-gray-50"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={saving}
        className="px-5 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save"}
      </button>
    </div>
  );
}