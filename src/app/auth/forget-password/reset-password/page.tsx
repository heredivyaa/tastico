"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useForgetPasswordReset from "@/hooks/auth/useForgetPasswordReset";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const {
    mutate: resetPassword,
    isPending,
    error,
  } = useForgetPasswordReset();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    resetPassword(
      {
        email,
        otp,
        newPassword,
        confirmPassword,
      },
      {
        onSuccess: () => {
          router.push("/auth/login");
        },
      }
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-full max-w-md"
      >
        <h1 className="text-2xl font-bold text-center mb-4">
          Reset Password
        </h1>

        <input
          type="text"
          placeholder="OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full border p-2 rounded mb-3"
          required
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full border p-2 rounded mb-3"
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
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
          {isPending ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
}
