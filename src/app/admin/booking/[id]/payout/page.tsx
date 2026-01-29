"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import BillBreakdown from "@/components/booking/BillBreakdown";

export default function AdminBookingPayoutPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchPayoutDetails = async () => {
    const res = await api.get(`/admin/dashboard/booking/${id}/payout`);
    setData(res.data); // ✅ important
  };

  useEffect(() => {
    fetchPayoutDetails();
  }, []);

  const handlePayout = async (partnerId: string) => {
    setLoading(true);
    try {
      await api.post(`/admin/dashboard/booking/${id}/payout`, {
        partnerId,
      });


      toast.success("Payout initiated");
      fetchPayoutDetails();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Payout failed");
    } finally {
      setLoading(false);
    }
  };

  if (!data) return <div>Loading...</div>;

  const settlement = data.settlement;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-xl font-semibol ">Booking Payout</h2>

      {/* Booking Info */}
      <div className="card shadow space-y-1">
        <p>
          <b>Booking ID:</b>{" "}
          {data.bookingId.slice(0, 8).toUpperCase()}
        </p>
        <p>
          <b>Total Amount:</b> ₹{data.totalAmount}
        </p>
        <BillBreakdown bill={data.billBreakdown} />
      </div>

      <div>
        {/* Settlement Info */}
        {settlement && (
          <div
            className={`card rounded border`}>
            <h4 className="font-semibold mb-2">Settlement Status</h4>
            <p>Partner Amount: ₹{settlement.partnerAmount}</p>
            <p>Status: {settlement.status}</p>
            <p>
              Date:{" "}
              {new Date(settlement.processedAt).toLocaleDateString()}
            </p>
          </div>
        )}
      </div>


      {/* Partner List */}
      <div className="space-y-4">
        {data.partners.map((partner: any) => {
          const isThisPartnerSettled =
            settlement?.partnerId === partner.partnerId;

          const disablePayout =
            settlement &&
            settlement.status !== "FAILED";

          return (
            <div
              key={partner.partnerId}
              className="border p-4 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-medium">{partner.name}</p>
                <p className="text-sm text-gray-500">
                  {partner.serviceCategory}
                </p>

                {isThisPartnerSettled && (
                  <p className="text-sm mt-1">
                    Status: <b>{settlement.status}</b>
                  </p>
                )}
              </div>

              {!settlement || settlement.status === "FAILED" ? (
                <Button
                  disabled={loading || disablePayout}
                  onClick={() => handlePayout(partner.partnerId)}
                >
                  {settlement ? "Retry Payout" : "Payout Partner"}
                </Button>
              ) : (
                <Button disabled variant="secondary">
                  Payout Locked
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
