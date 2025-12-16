"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authService } from "@/services/auth.service";

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState<string | null>(null);

  // Countdown for resend OTP
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // -----------------------
  // VERIFY OTP
  // -----------------------
  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!otp) return setError("Please enter the OTP");

    try {
      setLoading(true);

      const res = await authService.verifyEmailOTP({
        email,
        otp,
      });

      if (res?.data.success) {
        router.replace("/user/dashboard");
      }

    } catch (err: any) {
      setError(err?.response?.data?.error || err?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------
  // RESEND OTP
  // -----------------------
  const resendOtp = async () => {
    try {
      setResendLoading(true);
      setError(null);

      await authService.sendEmailOTP({ email });

      setTimer(60);
    } catch (err) {
      setError("Failed to resend OTP");
    } finally {
      setResendLoading(false);
    }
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
            placeholder="Enter 6-digit OTP"
            className="w-full px-4 py-3 border text-black rounded-lg text-lg text-center tracking-widest focus:ring-2 focus:ring-[#800020]"
            value={otp}
            maxLength={6}
            onChange={(e) => setOtp(e.target.value)}
          />

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#800020] text-white text-lg rounded-lg hover:bg-[#a00030] transition disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        <div className="flex items-center justify-center mt-4">
          {timer > 0 ? (
            <p className="text-gray-600 text-sm">Resend OTP in {timer}s</p>
          ) : (
            <button
              onClick={resendOtp}
              disabled={resendLoading}
              className="text-[#800020] font-semibold hover:underline disabled:opacity-50"
            >
              {resendLoading ? "Sending..." : "Resend OTP"}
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
