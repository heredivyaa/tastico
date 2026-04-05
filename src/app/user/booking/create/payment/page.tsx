"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import { useMyBookingDetails } from "@/hooks/user/booking/useMyBookingDetails";
import { getPartnerPercentage } from "@/app/utils/payout/getPartnerPercentage";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function PaymentPage() {
  const params = useSearchParams();
  const router = useRouter();
  const bookingId = params.get("bookingId");
  const paymentType = params.get("paymentType") || "FULL";

  const { data: booking, isLoading } =
    useMyBookingDetails(bookingId || "");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);

  const isSinger =
    booking?.serviceCategory === "SINGER";

  /* ---------------- OTP VERIFY ---------------- */  // otp is _:  TASTICOSINGER
  const verifyOtp = () => {
    if (otpInput.trim() === "TASTICOSINGER") {
      setOtpVerified(true);
      setError("");
    } else {
      setError("Invalid OTP. Please contact support.");
    }
  };

  /* ---------------- RAZORPAY ---------------- */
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

      const res = await api.post(
        "/payment/booking/initiate",
        { bookingId, paymentType }
      );

      const {
        orderId,
        amount,
        currency,
        razorpayKey,
      } = res.data;

      const options = {
        key: razorpayKey,
        amount,
        currency,
        name: "Tastico",
        description: "Booking Payment",
        order_id: orderId,

        handler: async function (response: any) {
          try {
            await api.post("/payment/booking/verify", {
              razorpayOrderId:
                response.razorpay_order_id,
              razorpayPaymentId:
                response.razorpay_payment_id,
              razorpaySignature:
                response.razorpay_signature,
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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="card rounded-lg shadow-lg p-8 max-w-md w-full space-y-6">
        <h1 className="text-3xl font-bold text-center">
          Complete Payment
        </h1>

        <p className="text-center text-gray-600">
          Booking ID:
          <span className="block font-mono text-sm mt-1">
            {bookingId}
          </span>
        </p>

        <div className="bg-primary/5 rounded-xl p-6 text-center border border-primary/10">
          <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">
            {paymentType === "ADVANCE" ? "Advance to Pay" : "Amount to Pay"}
          </p>
          <p className="text-4xl font-extrabold text-primary">
            ₹{paymentType === "ADVANCE" && 
              (booking?.serviceCategory?.includes("CHEF") || 
               booking?.serviceCategory?.includes("COOK") || 
               booking?.serviceCategory?.includes("BARTENDER")) 
               ? Math.ceil((booking?.billBreakdown?.totalAmount * (100 - getPartnerPercentage(booking?.billBreakdown?.totalAmount))) / 100) 
               : (booking?.billBreakdown?.totalAmount || 0)}
          </p>
        </div>

          <>
            {error && (
              <p className="text-red-500 text-center">
                {error}
              </p>
            )}

            <button
              onClick={startPayment}
              disabled={loading}
              className={`w-full py-3 rounded-lg font-bold transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-primary text-white hover:bg-gray-700"
              }`}
            >
              {loading
                ? "Processing..."
                : "Pay Now"}
            </button>
          </>

      </div>
    </div>
  );
}
