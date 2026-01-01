import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AssignedPartners({ booking }: any) {
  const partners = booking.bookingPartners ?? [];

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Assigned Partner(s)</h2>

      {!partners.length ? (
        <p className="text-sm text-gray-500">No partner assigned yet.</p>
      ) : (
        <div className="space-y-3">
          {partners.map((bp: any) => (
            <div key={bp.id} className="flex justify-between border rounded p-3">
              <div>
                <p className="font-medium">{bp.partner.user.name}</p>
                <p className="text-sm text-gray-500">Status: {bp.status}</p>
              </div>
              <Button size="sm" variant="outline" asChild>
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
