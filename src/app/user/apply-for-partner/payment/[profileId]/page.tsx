"use client";

import { Button } from "@/components/ui/button";
import api from "@/lib/api";
import { useParams, useRouter } from "next/navigation";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function PaymentPage() {
  const router = useRouter();
  const { profileId } = useParams<{ profileId: string }>();

  const pay = async () => {
    try {
      // ✅ 1. Create order
      const res = await api.post("/payment/create-order", {
        type: "PARTNER_REG",
      });

      const { orderId, amount, currency, razorpayKey } = res.data;

      if (!window.Razorpay) {
        alert("Razorpay SDK not loaded");
        return;
      }

      // ✅ 2. Open checkout
      const rzp = new window.Razorpay({
        key: razorpayKey,
        amount, // ✅ already in paise
        currency,
        name: "Tastico",
        description: "Partner Registration Fee",
        order_id: orderId,

        handler: async (response: any) => {
          await api.post("/payment/verify", {
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          });

          router.push(`/user/apply-for-partner/success/${profileId}`);
        },

        theme: { color: "#000000" },
      });

      rzp.open();
    } catch (err) {
      alert("Payment failed. Try again.");
    }
  };

  return (
    <div className="max-w-md p-4">
      <div className=" bg-white mx-auto text-center space-y-6 p-2 rounded-2xl">
        <h2 className="text-xl font-semibold">Partner Registration Fee</h2>
        <p className="text-gray-600">
          Complete payment to submit your application.
        </p>
        <Button onClick={pay} className="w-full mb-6">
          Pay Now
        </Button>
      </div>
    </div>
  );
}
