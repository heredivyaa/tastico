"use client";

import { getPartnerServiceAmount } from "@/app/utils/payout/getPartnerServiceAmount";
import { Button } from "@/components/ui/button";
import { formatServiceCategory } from "@/lib/formatServiceCategory";

/* ================= TYPES ================= */

export type PayoutConfig = {
  amount?: number;
  upiId?: string;
};

type PartnerPayoutCardProps = {
  billBreakdown: any;
  partner: any;
  config: PayoutConfig;
  loading: boolean;
  settlement: any;
  onChange: (value: PayoutConfig) => void;
  onPayout: () => void;
};

export default function PartnerPayoutCard({
  billBreakdown,
  partner,
  config,
  loading,
  settlement,
  onChange,
  onPayout,
}: PartnerPayoutCardProps) {


  const serviceAmount = getPartnerServiceAmount(
    partner.serviceCategory,
    billBreakdown
  );

  // ✅ default = serviceAmount, editable override
  const payoutAmount = config.amount ?? serviceAmount;

  const disabled = settlement?.status === "COMPLETED" || settlement?.status === "PROCESSING"

  return (
    <div className="card space-y-4">
      {/* HEADER */}
      <div className="flex justify-between">
        <div>
          <p className="font-medium">{partner.name}</p>
          <p className="text-sm text-gray-500">{formatServiceCategory(partner.serviceCategory)}</p>
          <p className="text-sm">Default UPI: {partner.documents.upiId}</p>
        </div>

        {settlement && (
          <span className="text-sm">
            Status: <b>{settlement.status}</b>
          </span>
        )}
      </div>

      {/* PAYOUT */}
      <div className="border rounded-md p-3 text-sm space-y-2">
        <p>
          <b>{formatServiceCategory(partner.serviceCategory)} Service Amount:</b> ₹{serviceAmount}
        </p>

        <p className="flex items-center gap-2">
          <b>Payout Amount:</b> ₹
          <input
            type="number"
            value={payoutAmount}
            className="border px-2 py-1 w-28 rounded-md"
            onChange={(e) =>
              onChange({
                ...config,
                amount: Number(e.target.value),
              })
            }
          />
        </p>

        {config.amount !== undefined && (
          <p className="text-xs text-orange-600">
            Manual override applied
          </p>
        )}

        <p className="text-xs text-gray-500">
          Service amount is paid by default
        </p>
      </div>

      {/* UPI */}
      {(
        <input
          type="text"
          placeholder="Override UPI ID (optional)"
          value={config.upiId ?? ""}
          className="border px-2 py-1 w-full sm:w-64 rounded-md"
          onChange={(e) =>
            onChange({
              ...config,
              upiId: e.target.value,
            })
          }
        />
      )}

      {/* ACTION */}
      <Button
        disabled={loading || disabled || payoutAmount === 0}
        onClick={onPayout}
      >
        {loading ? "Processing..." : "Payout Partner"}
      </Button>
    </div>
  );
}
