"use client";

import React, { useState } from "react";
import { partnerService } from "@/services/partner.service";
import { X } from "lucide-react";

export default function OtpVerifyModal({ booking, onClose, onVerified }:
  { booking: any, onClose: () => void, onVerified?: () => void }) {

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setError(null);
    if (!otp) return setError("Enter OTP");
    try {
      setLoading(true);
      const res = await partnerService.verifyOtp(booking.id, { otp });
      const payload = res.data ?? res;
      if (payload.success) {
        onVerified?.();
      } else {
        setError(payload.error || "Verification failed");
      }
    } catch (e: any) {
      setError(e.response?.data?.error || e.message || "Failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-md bg-card/90 backdrop-blur-xl border border-primary/20 rounded-[2rem] p-8 shadow-2xl scale-in-center animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold tracking-tight text-foreground">Verify OTP</h3>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-primary/10 text-primary transition-colors"><X size={20} /></button>
        </div>

        <p className="text-sm text-gray-600 mb-4">Booking: <strong>{booking.id}</strong> • {booking.customer?.user?.name}</p>

        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit OTP"
          className="w-full h-16 bg-muted border-2 border-primary/10 focus:border-primary rounded-2xl mb-6 text-center text-3xl font-black tracking-[0.5em] transition-all outline-none"
        />

        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

        <div className="flex flex-col gap-3">
          <button onClick={submit} disabled={loading} className="btn-primary w-full h-12 rounded-xl text-lg">
            {loading ? "Verifying..." : "Confirm & Verify"}
          </button>
          <button onClick={onClose} className="btn-ghost w-full">Cancel</button>
        </div>
      </div>
    </div>
  );
}
