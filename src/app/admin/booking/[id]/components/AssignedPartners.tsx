import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AssignedPartners({ booking }: any) {
  const partners = booking.bookingPartners ?? [];

  return (
    <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm space-y-4">
      <h2 className="text-xl font-bold">
        Assigned Partner(s)
      </h2>

      {!partners.length ? (
        <p className="text-sm text-muted-foreground">
          No partner assigned yet.
        </p>
      ) : (
        <div className="space-y-3">
          {partners.map((bp: any) => (
            <div
              key={bp.id}
              className="flex justify-between items-center gap-4 border border-border rounded-lg p-3"
            >
              <div className="space-y-0.5">
                <p className="font-medium">
                  {bp.partner.user.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  Status:{" "}
                  <span className="font-medium text-foreground">
                    {bp.status}
                  </span>
                </p>
              </div>

              <Button size="sm" className="btn-outline" asChild>
                <Link href={`/admin/booking/${booking.id}/assign-partner`}>
                  Reassign
                </Link>
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
