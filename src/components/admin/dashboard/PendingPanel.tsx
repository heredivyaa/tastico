import Link from "next/link";

type Props = {
  title: string;
  items: any[];
  linkPath: string;
};

export default function PendingPanel({ title, items, linkPath }: Props) {
  return (
    <div className="bg-card border border-border rounded-xl shadow p-4 sm:p-6">
      <h3 className="font-semibold mb-4">{title}</h3>

      {items.length > 0 ? (
        items.map((item) => (
          <Link
            key={item.id}
            href={`${linkPath}${item.id}`}
            className="flex justify-between py-3 border-b last:border-none text-sm"
          >
            <span className="truncate">
              {item.user?.name ?? item.id.slice(0, 8)}
            </span>
            <span className="text-orange-500">View</span>
          </Link>
        ))
      ) : (
        <p className="text-sm text-gray-500">No pending items</p>
      )}
    </div>
  );
}
