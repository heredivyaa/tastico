"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ServiceCategory } from "@prisma/client";
import { useAssignCancelPartner } from "@/hooks/admin/booking/useAssignCancelPartner";
import { toast } from "react-toastify";
import api from "@/lib/api";
import { useAdminBookingDetails } from "@/hooks/admin/booking";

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
          {partners.map((bp: any) => (
            <PartnerRow
              key={bp.id}
              bp={bp}
              bookingId={booking.id}
              isCancelling={
                cancelMutation.isPending &&
                cancelMutation.variables?.partnerId === bp.partnerId
              }
              onCancel={() =>
                handleCancel(bp.partnerId, bp.category as ServiceCategory)
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Per-partner row with settle amount override ─── */
function PartnerRow({
  bp,
  bookingId,
  isCancelling,
  onCancel,
}: {
  bp: any;
  bookingId: string;
  isCancelling: boolean;
  onCancel: () => void;
}) {
  const isAccepted = bp.accepted;
  const [amount, setAmount] = useState<string>(
    bp.manualSettleAmount !== null && bp.manualSettleAmount !== undefined
      ? String(bp.manualSettleAmount)
      : ""
  );
  const [saving, setSaving] = useState(false);

  const handleSaveAmount = async () => {
    setSaving(true);
    try {
      await api.patch(`/admin/booking/${bookingId}/partner-settle-amount`, {
        bookingPartnerId: bp.id,
        manualSettleAmount: amount === "" ? null : Number(amount),
      });
      toast.success("Settle amount updated");
    } catch {
      toast.error("Failed to update settle amount");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setAmount("");
    setSaving(true);
    try {
      await api.patch(`/admin/booking/${bookingId}/partner-settle-amount`, {
        bookingPartnerId: bp.id,
        manualSettleAmount: null,
      });
      toast.success("Reset to default amount");
    } catch {
      toast.error("Failed to reset");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="border border-border rounded-lg p-3 space-y-3">
      {/* TOP ROW */}
      <div className="flex justify-between items-center gap-4">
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
              <span className="text-success-500 font-medium">Accepted</span>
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
          onClick={onCancel}
        >
          {isCancelling ? "Cancelling..." : "Cancel-assign"}
        </Button>
      </div>

      {/* ── SETTLE AMOUNT OVERRIDE ── */}
      <div className="bg-muted/40 rounded-lg p-3 space-y-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          Partner Settle Amount (Admin Override)
        </p>

        {bp.manualSettleAmount !== null && bp.manualSettleAmount !== undefined && (
          <p className="text-xs text-orange-500 font-medium">
            ⚠ Manual override active — Default auto-calc is bypassed
          </p>
        )}

        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">₹</span>
          <Input
            type="number"
            min={0}
            placeholder="Leave blank for auto-calculated default"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-44 h-8 text-sm"
          />
          <Button size="sm" onClick={handleSaveAmount} disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </Button>
          {amount !== "" && (
            <Button
              size="sm"
              variant="ghost"
              onClick={handleReset}
              disabled={saving}
              className="text-muted-foreground"
            >
              Reset
            </Button>
          )}
        </div>

        <p className="text-[11px] text-muted-foreground">
          If blank, default percentage-based amount will be used at payout time.
        </p>
      </div>
    </div>
  );
}
