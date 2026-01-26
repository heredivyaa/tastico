export default function StatusHistory({ history }: any) {
  return (
    <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm space-y-4">
      <h2 className="text-xl font-bold">
        Status History
      </h2>

      <ul className="space-y-2 text-sm">
        {history.map((h: any) => (
          <li
            key={h.id}
            className="flex justify-between items-center gap-4"
          >
            <span className="font-medium">
              {h.status}
            </span>

            <span className="text-xs text-muted-foreground">
              {new Date(h.changedAt).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
