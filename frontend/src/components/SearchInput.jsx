export default function SearchInput({ value, onChange, placeholder = "Search..." }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-4 outline-none focus:ring-2 focus:ring-blue-300"
    />
  );
}