"use client";

import { useState, useRef } from "react";
import { toast } from "react-toastify";
import { useVerifyArrivalOtp } from "@/hooks/partner/usePartnerBookings";

export default function ReachLocationOtp({ booking }: any) {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const { mutate, isPending } = useVerifyArrivalOtp();

  const isAccepted = booking.bookingPartners[0]?.accepted;

  if (isAccepted === false) return null;
  if (booking.status === "REACHED" || booking.status === "COMPLETED")
    return null;

  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const finalOtp = otp.join("");

    if (finalOtp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    mutate(
      { bookingId: booking.id, otp: finalOtp },
      {
        onSuccess: () => {
          toast.success("Arrival OTP verified successfully");
          setOtp(Array(6).fill(""));
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Invalid or expired OTP"
          );
        },
      }
    );
  };

  return (
    <div className="card flex flex-col gap-4 p-4 sm:p-6">
      <label className="text-sm font-medium text-slate-700">
        Enter 6-digit Arrival OTP
      </label>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        {/* OTP Inputs */}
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
                focus:ring-4 focus:ring-blue-500/10
                outline-none transition-all
              "
            />
          ))}
        </div>

        {/* VERIFY BUTTON */}
        <button
          onClick={handleVerify}
          disabled={isPending}
          className="
            h-12 sm:h-14
            px-6
            font-semibold
            rounded-lg
            shadow-lg shadow-orange-500/30
            disabled:opacity-50 disabled:shadow-none
            transition-all
            flex items-center justify-center
            min-w-[140px]
          "
        >
          {isPending ? "Verifying..." : "Verify OTP"}
        </button>
      </div>
    </div>
  );
}
