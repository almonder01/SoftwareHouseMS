export default function PageHeader({ title, buttonLabel, onButtonClick }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
      {buttonLabel && (
        <button
          onClick={onButtonClick}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
        >
          {buttonLabel}
        </button>
      )}
    </div>
  );
}