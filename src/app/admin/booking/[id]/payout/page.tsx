"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import { toast } from "react-toastify";

import BookingInfoCard from "@/components/admin/booking/BookingInfoCard";
import PartnersPayoutList from "@/components/admin/booking/PartnersPayoutList";
import { PayoutConfig } from "@/components/admin/booking/PartnerPayoutCard";
import { getPartnerServiceAmount } from "@/app/utils/payout/getPartnerServiceAmount";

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
      const res = await api.get(`/admin/dashboard/booking/${id}/payout`);
      const booking = res.data;

      setData(booking);

      const autoConfig: Record<string, PayoutConfig> = {};

      booking.partners.forEach((partner: any) => {
        const serviceAmount = getPartnerServiceAmount(
          partner.serviceCategory,
          booking.billBreakdown
        );

        // ✅ service amount = default payout
        autoConfig[partner.partnerId] = {
          amount: serviceAmount,
        };
      });

      setPayoutConfig(autoConfig);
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
        payoutAmount: payoutConfig[partnerId]?.amount,
        upiId: payoutConfig[partnerId]?.upiId,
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

      <BookingInfoCard
        bookingId={data.bookingId}
        totalAmount={data.totalAmount}
        billBreakdown={data.billBreakdown}
      />

      <PartnersPayoutList
        partners={data.partners}
        billBreakdown={data.billBreakdown}
        payoutConfig={payoutConfig}
        loadingPartnerId={loadingPartnerId}
        onConfigChange={(partnerId, value) =>
          setPayoutConfig((prev) => ({
            ...prev,
            [partnerId]: value,
          }))
        }
        onPayout={handlePayout}
      />
    </div>
  );
}
