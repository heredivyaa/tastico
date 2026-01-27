import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PendingPartnerAssignmentPanel({
  title,
  items,
}: {
  title: string;
  items: any[];
}) {
  const router = useRouter();
  return (
    <div className="bg-card rounded-xl border border-border shadow-sm p-4 sm:p-6">
      {/* HEADER */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-foreground">
          {title}
        </h3>

        <span className="rounded-full bg-warning/20 px-2 py-1 text-xs font-semibold text-warning">
          {items.length}
        </span>
      </div>

      {/* CONTENT */}
      {items.length > 0 ? (
        <div className="divide-y divide-border">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => router.push(`/admin/booking/${item.id}`)}
              className="flex items-center justify-between gap-4 rounded-md px-2 py-3 text-sm
                         transition hover:bg-muted/40 cursor-pointer"
            >
              <div>
                <p className="text-xs text-muted-foreground">
                  ID: {item.id.slice(0, 8)}
                </p>
                <p className="font-medium text-foreground">
                  ₹ {item.totalAmount}
                </p>
              </div>

              <div className="text-right text-xs text-muted-foreground ">
                <p>
                  {new Date(item.startTime).toLocaleString()}
                </p>
                <p className="font-medium text-foreground">
                  {item.city?.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-6 text-center text-sm text-muted-foreground">
          No pending bookings
        </p>
      )}
    </div>
  );
}
