"use client";

import { Button } from "@/components/ui/button";
import { ServiceCategory } from "@/generated/prisma/enums";
import { useAssignCancelPartner } from "@/hooks/admin/booking/useAssignCancelPartner";

export default function AssignedPartners({ booking }: any) {
  const partners = booking.bookingPartners ?? [];
  const cancelMutation = useAssignCancelPartner();

  const handleCancel = (
    partnerId: string,
    serviceCategory: ServiceCategory
  ) => {
    cancelMutation.mutate({
      bookingId: booking.id,
      partnerId,
      serviceCategory,
    });
  };

  return (
    <div className="bg-card text-card-foreground p-2 rounded-xl border border-border shadow-sm space-y-4">
      <h2 className="text-xl font-bold">Assigned Partner(s)</h2>

      {!partners.length ? (
        <p className="text-sm text-muted-foreground">
          No partner assigned yet.
        </p>
      ) : (
        <div className="space-y-3">
          {partners.map((bp: any) => {
            const isAccepted = bp.accepted;
            const isCancelling =
              cancelMutation.isPending &&
              cancelMutation.variables?.partnerId === bp.partnerId;

            return (
              <div
                key={bp.id}
                className="flex justify-between items-center gap-4 border border-border rounded-lg p-3"
              >
                {/* LEFT */}
                <div className="space-y-1">
                  <p className="font-medium">{bp.partner.user.name}</p>

                  <p className="text-xs text-muted-foreground">
                    Service:{" "}
                    <span className="font-medium text-green-500 text-foreground">
                      {bp.category}
                    </span>
                  </p>

                  <p className="text-xs">
                    Status:{" "}
                    {isAccepted ? (
                      <span className="text-success-500 font-medium">
                        Accepted
                      </span>
                    ) : (
                      <span className="text-warning-500 font-medium">
                        Pending Acceptance
                      </span>
                    )}
                  </p>
                </div>

                {/* RIGHT */}
                <Button
                  size="sm"
                  variant="outline"
                  disabled={isAccepted || isCancelling}
                  title={
                    isAccepted
                      ? "Partner has already accepted"
                      : "Cancel assigned partner"
                  }
                  onClick={() =>
                    handleCancel(
                      bp.partnerId,
                      bp.category as ServiceCategory
                    )
                  }
                >
                  {isCancelling ? "Cancelling..." : "Cancel-assign"}
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
