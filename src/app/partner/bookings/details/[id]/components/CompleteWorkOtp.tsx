"use client";

import { useState, useRef } from "react";
import { toast } from "react-toastify";
import {
  useVerifyCompletionOtp,
  useCompleteBooking,
} from "@/hooks/partner/usePartnerBookings";

export default function CompleteWorkOtp({ booking }: any) {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const verifyOtp = useVerifyCompletionOtp();
  const completeBooking = useCompleteBooking();

  // Only show after arrival verified
  if (booking.status !== "REACHED") return null;

  /* ================= OTP INPUT HANDLERS ================= */
  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  /* ================= VERIFY COMPLETION OTP ================= */
  const handleVerifyOtp = () => {
    const finalOtp = otp.join("");

    if (finalOtp.length !== 6) {
      toast.error("Please enter a valid 6-digit completion OTP");
      return;
    }

    verifyOtp.mutate(
      { bookingId: booking.id, otp: finalOtp },
      {
        onSuccess: () => {
          toast.success("Completion OTP verified successfully");
          setOtp(Array(6).fill(""));
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message ||
              "Invalid or expired completion OTP"
          );
        },
      }
    );
  };

  /* ================= COMPLETE BOOKING ================= */
  const handleCompleteBooking = () => {
    completeBooking.mutate(booking.id, {
      onSuccess: () => {
        toast.success("Booking completed successfully 🎉");
      },
      onError: () => {
        toast.error("Failed to complete booking");
      },
    });
  };

  return (
    <div className="card p-4 sm:p-6 space-y-4">
      <h3 className="text-lg font-semibold text-slate-800">
        Complete Work
      </h3>

      {/* OTP INPUTS */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="flex gap-2 justify-center">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                inputsRef.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className="
                w-10 h-12 sm:w-12 sm:h-14
                text-center text-lg sm:text-xl font-bold
                border-2 rounded-lg
                focus:ring-4 focus:ring-purple-500/10
                outline-none transition-all
              "
            />
          ))}
        </div>

        <button
          onClick={handleVerifyOtp}
          disabled={verifyOtp.isPending}
          className="
            h-12 sm:h-14
            px-6
            font-semibold
            rounded-lg
            bg-purple-600 text-white
            shadow-lg shadow-purple-500/30
            disabled:opacity-50 disabled:shadow-none
            transition-all
            min-w-[160px]
          "
        >
          {verifyOtp.isPending ? "Verifying..." : "Verify Completion OTP"}
        </button>
      </div>

      {/* COMPLETE BOOKING */}
      <button
        onClick={handleCompleteBooking}
        disabled={completeBooking.isPending}
        className="
          w-full sm:w-auto
          bg-green-700 text-white
          px-6 py-3
          rounded-lg font-semibold
          shadow-lg shadow-green-600/30
          disabled:opacity-50 disabled:shadow-none
          transition-all
        "
      >
        {completeBooking.isPending
          ? "Completing..."
          : "Complete Booking"}
      </button>
    </div>
  );
}
