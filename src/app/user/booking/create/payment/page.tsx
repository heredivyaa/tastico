"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import api from "@/lib/api";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function PaymentPage() {
  const params = useSearchParams();
  const router = useRouter();
  const bookingId = params.get("bookingId");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const startPayment = async () => {
    if (!bookingId) {
      setError("Booking ID missing");
      return;
    }

    if (!window.Razorpay) {
      setError("Payment gateway not loaded");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // ✅ CORRECT API
      // 1️⃣ Initiate payment
      const res = await api.post("/payment/booking/initiate", {
        bookingId,
      });

      console.log(res.data);

      // ✅ CORRECT DATA EXTRACTION
      const {
        orderId,
        amount,
        currency,
        razorpayKey,
      } = res.data;

      const options = {
        key: razorpayKey, // ✅ FIXED
        amount,
        currency,
        name: "Tastico",
        description: "Booking Payment",
        order_id: orderId,

        handler: async function (response: any) {
          try {
            await api.post("/payment/booking/verify", {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            router.push(
              `/user/booking/create/payment/success?bookingId=${bookingId}`
            );
          } catch {
            router.push(
              `/user/booking/create/payment/failure?bookingId=${bookingId}`
            );
          }
        },

        modal: {
          ondismiss: () => {
            router.push(
              `/user/booking/create/payment/failure?bookingId=${bookingId}`
            );
          },
        },

        theme: {
          color: "#000000",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      setError("Failed to initiate payment");

      router.push(
        `/user/booking/create/payment/failure?bookingId=${bookingId}`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full space-y-6">
        <h1 className="text-3xl font-bold text-center">
          Complete Payment
        </h1>

        <p className="text-center text-gray-600">
          Booking ID:
          <span className="block font-mono text-sm mt-1">
            {bookingId}
          </span>
        </p>

        {error && (
          <p className="text-red-500 text-center">{error}</p>
        )}

        <button
          onClick={startPayment}
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold transition ${loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-black text-white hover:bg-gray-900"
            }`}
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </div>
    </div>
  );
}
