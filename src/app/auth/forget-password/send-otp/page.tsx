"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import useForgetPasswordSendOtp from "@/hooks/auth/useForgetPasswordSendOtp";

export default function SendOtpPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");

  const {
    mutate: sendOtp,
    isPending,
    error,
  } = useForgetPasswordSendOtp();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    sendOtp(
      { identifier },
      {
        onSuccess: () => {
          router.push(
            `/auth/forget-password/reset-password?email=${encodeURIComponent(
              identifier
            )}`
          );
        },
      }
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-full max-w-md rounded-2xl"
      >
        <h1 className="text-2xl font-bold text-center mb-4">
          Forgot Password
        </h1>

        <input
          type="text"
          placeholder="Email or Phone"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          className="w-full border p-2 rounded mb-3"
          required
        />

        {error && (
          <p className="text-red-500 text-sm mb-2">
            {(error as Error).message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-black text-white py-2 rounded"
        >
          {isPending ? "Sending OTP..." : "Send OTP"}
        </button>
      </form>
    </div>
  );
}
