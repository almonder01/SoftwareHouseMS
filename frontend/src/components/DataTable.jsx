export default function DataTable({ headers, children, empty = "No records found." }) {
  return children && Array.isArray(children) && children.length === 0 ? (
    <p className="text-sm text-gray-400">{empty}</p>
  ) : (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            {headers.map((h) => (
              <th key={h} className="text-left px-4 py-3 text-gray-500 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">{children}</tbody>
      </table>
    </div>
  );
}