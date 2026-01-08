"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useVerifyEmailOtp } from "@/hooks/auth/useVerifyEmailOtp";
import { useSendEmailOtp } from "@/hooks/auth/useSendEmailOtp";
import { toast } from "react-toastify";


export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState<string | null>(null);

  const verifyMutation = useVerifyEmailOtp();
  const resendMutation = useSendEmailOtp();

  // Redirect if email missing
  useEffect(() => {
    if (!email) router.replace("/auth/login");
  }, [email, router]);

  // Countdown timer
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // Verify OTP
  const verifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otp.length !== 6) {
      setError("OTP must be 6 digits");
      return;
    }

    verifyMutation.mutate(
      { email: email!, otp },
      {
        onSuccess: () => {
          toast.success("Email verified successfully 🎉");
          router.replace("/");
          // 🔄 Refresh layout (Navbar, auth state, etc.)
          router.refresh(); 
        },
        onError: (err: any) =>
          toast.error(err?.response?.data?.message || "Invalid OTP"),
      }
    );

  };

  // Resend OTP
  const resendOtp = () => {
    setError(null);
    resendMutation.mutate(
      { email: email! },
      {
        onSuccess: () => {
          toast.info("OTP resent successfully");
          setTimer(60);
        },
        onError: () => toast.error("Failed to resend OTP"),
      }
    );

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2b0010] via-[#400018] to-[#800020] px-4">
      <div className="w-full max-w-md bg-white/95 rounded-2xl shadow-xl p-8 border border-[#800020]/20">

        <h1 className="text-3xl font-extrabold text-center text-[#800020]">
          Verify Your Email
        </h1>

        <p className="text-center text-gray-600 text-sm mt-1 mb-6">
          A 6-digit OTP has been sent to <strong>{email}</strong>
        </p>

        <form onSubmit={verifyOtp} className="space-y-5">
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, ""))
            }
            placeholder="Enter 6-digit OTP"
            className="w-full px-4 py-3 border text-black rounded-lg text-lg text-center tracking-widest focus:ring-2 focus:ring-[#800020]"
          />

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={verifyMutation.isPending}
            className="w-full py-3 bg-[#800020] text-white text-lg rounded-lg hover:bg-[#a00030] transition disabled:opacity-50"
          >
            {verifyMutation.isPending ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        <div className="flex items-center justify-center mt-4">
          {timer > 0 ? (
            <p className="text-gray-600 text-sm">Resend OTP in {timer}s</p>
          ) : (
            <button
              onClick={resendOtp}
              disabled={resendMutation.isPending}
              className="text-[#800020] font-semibold hover:underline disabled:opacity-50"
            >
              {resendMutation.isPending ? "Sending..." : "Resend OTP"}
            </button>
          )}
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Enter the OTP to verify and automatically login.
        </p>
      </div>
    </div>
  );
}
