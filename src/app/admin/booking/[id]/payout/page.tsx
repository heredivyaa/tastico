"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import BillBreakdown from "@/components/booking/BillBreakdown";

/* ================= TYPES ================= */

type PayoutConfig = {
  percentage?: number;
  amount?: number;
  upiId?: string; // ✅ ADDED
};

type PartnerPayoutCardProps = {
  partner: any;
  config: PayoutConfig;
  loading: boolean;
  isProcessing: boolean;
  onChange: (value: PayoutConfig) => void;
  onPayout: () => void;
};

/* ================= PARTNER CARD ================= */

function PartnerPayoutCard({
  partner,
  config,
  loading,
  isProcessing,
  onChange,
  onPayout,
}: PartnerPayoutCardProps) {
  const settlement = partner.settlement;

  return (
    <div className="card space-y-3">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
        <div>
          <p className="font-medium">{partner.name}</p>
          <p className="text-sm text-gray-500">
            {partner.serviceCategory}
          </p>
          <p className="text-sm">
            Default UPI: {partner.documents.upiId}
          </p>
        </div>

        {settlement && (
          <span className="text-sm">
            Status: <b>{settlement.status}</b>
          </span>
        )}
      </div>

      {/* CONFIG + ACTION */}
      <div className="flex flex-col gap-3">
        {/* PAYOUT CONFIG */}
        {!isProcessing && (
          <>
            {/* UPI OVERRIDE */}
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

            <p className="text-xs text-gray-500">
              Using UPI: {config.upiId || partner.documents.upiId}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 items-center">
              {/* PERCENTAGE */}
              <input
                type="number"
                placeholder="%"
                value={config.percentage ?? ""}
                disabled={!!config.amount}
                className="border px-2 py-1 w-full sm:w-20 rounded-md disabled:bg-gray-100"
                onChange={(e) =>
                  onChange({
                    ...config, // ✅ PRESERVE upiId
                    percentage: Number(e.target.value),
                    amount: undefined,
                  })
                }
              />

              <span className="text-sm text-gray-400 hidden sm:block">
                OR
              </span>

              {/* AMOUNT */}
              <input
                type="number"
                placeholder="₹ Amount"
                value={config.amount ?? ""}
                disabled={!!config.percentage}
                className="border px-2 py-1 w-full sm:w-32 rounded-md disabled:bg-gray-100"
                onChange={(e) =>
                  onChange({
                    ...config, // ✅ PRESERVE upiId
                    amount: Number(e.target.value),
                    percentage: undefined,
                  })
                }
              />
            </div>
          </>
        )}

        {/* ACTION */}
        <Button
          disabled={isProcessing || loading}
          onClick={onPayout}
          className="w-full sm:w-auto"
        >
          {loading
            ? "Processing..."
            : settlement?.status === "FAILED"
            ? "Retry Payout"
            : "Payout Partner"}
        </Button>
      </div>
    </div>
  );
}

/* ================= PAGE ================= */

export default function AdminBookingPayoutPage() {
  const { id } = useParams<{ id: string }>();

  const [data, setData] = useState<any>(null);
  const [loadingPartnerId, setLoadingPartnerId] = useState<string | null>(null);
  const [payoutConfig, setPayoutConfig] = useState<
    Record<string, PayoutConfig>
  >({});

  /* ================= FETCH ================= */

  const fetchPayoutDetails = async () => {
    try {
      const res = await api.get(
        `/admin/dashboard/booking/${id}/payout`
      );
      setData(res.data);
    } catch {
      toast.error("Failed to load payout details");
    }
  };

  useEffect(() => {
    if (id) fetchPayoutDetails();
  }, [id]);

  /* ================= PAYOUT ================= */

  const handlePayout = async (partnerId: string) => {
    setLoadingPartnerId(partnerId);

    try {
      await api.post(`/admin/dashboard/booking/${id}/payout`, {
        partnerId,
        payoutPercentage: payoutConfig[partnerId]?.percentage,
        payoutAmount: payoutConfig[partnerId]?.amount,
        upiId: payoutConfig[partnerId]?.upiId, // ✅ NOW CORRECT
      });

      toast.success("Payout processed successfully");
      fetchPayoutDetails();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Payout failed");
    } finally {
      setLoadingPartnerId(null);
    }
  };

  if (!data) return <div>Loading...</div>;

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold">Booking Payout</h2>

      {/* ================= BOOKING INFO ================= */}
      <div className="card shadow space-y-2 p-4">
        <p>
          <b>Booking ID:</b>{" "}
          {data.bookingId.slice(0, 8).toUpperCase()}
        </p>
        <p>
          <b>Total Amount:</b> ₹{data.totalAmount}
        </p>
        <BillBreakdown bill={data.billBreakdown} />
      </div>

      {/* ================= PARTNERS ================= */}
      <div className="space-y-4">
        {data.partners.map((partner: any) => {
          const settlement = partner.settlement;
          const isProcessing =
            settlement?.status === "PROCESSING" ||
            settlement?.status === "COMPLETED";

          return (
            <PartnerPayoutCard
              key={partner.partnerId}
              partner={partner}
              config={payoutConfig[partner.partnerId] || {}}
              loading={loadingPartnerId === partner.partnerId}
              isProcessing={isProcessing}
              onChange={(value) =>
                setPayoutConfig((prev) => ({
                  ...prev,
                  [partner.partnerId]: value,
                }))
              }
              onPayout={() =>
                handlePayout(partner.partnerId)
              }
            />
          );
        })}
      </div>
    </div>
  );
}
