"use client";

import { Button } from "@/components/ui/button";
import api from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useState } from "react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function PaymentPage() {
  const router = useRouter();
  const { profileId } = useParams<{ profileId: string }>();
  const [loading, setLoading] = useState(false);

  const pay = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const res = await api.post("/payment/create-order", {
        type: "PARTNER_REG",
      });

      if (res.data?.success === false) {
        if (res.data.message === "Payment already completed") {
          toast.success("Payment already completed");
          router.push(`/user/apply-for-partner/success/${profileId}`);
          return;
        }

        toast.error(res.data.message || "Unable to create payment");
        return;
      }

      const { orderId, amount, currency, razorpayKey } = res.data;

      if (!window.Razorpay) {
        toast.error("Razorpay SDK not loaded");
        return;
      }

      const rzp = new window.Razorpay({
        key: razorpayKey,
        amount,
        currency,
        name: "TASTICO",
        description: "Partner Registration Fee",
        order_id: orderId,

        handler: async (response: any) => {
          try {
            await api.post("/payment/verify", {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            router.push(
              `/user/apply-for-partner/success/${profileId}`
            );
          } catch {
            toast.error("Payment verification failed");
          }
        },

        modal: {
          ondismiss: () => toast.info("Payment cancelled"),
        },

        theme: {
          color: "var(--primary)", // theme-aware
        },
      });

      rzp.open();
    } catch (err: any) {
      if (err?.message === "Payment already completed") {
        toast.success("Payment already completed");
        router.push(`/user/apply-for-partner/success/${profileId}`);
        return;
      }

      toast.error(err?.message || "Payment failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full card text-center space-y-6">

        {/* HEADER */}
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-foreground">
            Partner Registration Fee
          </h2>
          <p className="text-sm text-muted-foreground">
            One-time payment to activate your partner profile
          </p>
        </div>

        {/* PRICE */}
        <div className="space-y-1">
          <p className="text-4xl font-bold text-primary">
            ₹149
          </p>
          <p className="text-xs text-muted-foreground">
            Inclusive of all taxes
          </p>
        </div>

        {/* CTA */}
        <Button
          onClick={pay}
          disabled={loading}
          className="w-full h-11 rounded-xl text-base"
        >
          {loading ? "Processing…" : "Pay Securely"}
        </Button>

        {/* FOOTER NOTE */}
        <p className="text-xs text-muted-foreground">
          Secure payments powered by Razorpay
        </p>
      </div>
    </div>
  );
}
