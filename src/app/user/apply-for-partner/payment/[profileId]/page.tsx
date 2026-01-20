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

      console.log("SUCCESS RESPONSE:", res.data);

      // ✅ Handle logical failure with 200 status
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
        name: "Tastico",
        description: "Partner Registration Fee",
        order_id: orderId,

        handler: async (response: any) => {
          try {
            await api.post("/payment/verify", {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            router.push(`/user/apply-for-partner/success/${profileId}`);
          } catch {
            toast.error("Payment verification failed");
          }
        },

        modal: {
          ondismiss: () => {
            toast.info("Payment cancelled");
          },
        },

        theme: { color: "#000000" },
      });

      rzp.open();
    } catch (err: any) {
      console.log(err);
      console.log("ERROR RESPONSE:", err?.message);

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
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white text-center space-y-6 p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold">
          Partner Registration Fee ₹149
        </h2>

        <p className="text-gray-600 text-sm">
          Complete payment to submit your application.
        </p>

        <Button
          onClick={pay}
          className="w-full"
          disabled={loading}
        >
          {loading ? "Processing..." : "Pay Now"}
        </Button>
      </div>
    </div>
  );
}
