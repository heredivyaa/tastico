export default function StatusHistory({ history }: any) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Status History</h2>
      <ul className="text-sm space-y-1">
        {history.map((h: any) => (
          <li key={h.id}>
            {h.status} —{" "}
            <span className="text-gray-500">
              {new Date(h.changedAt).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
