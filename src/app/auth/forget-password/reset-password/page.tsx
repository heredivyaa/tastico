"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";

import useForgetPasswordReset from "@/hooks/auth/useForgetPasswordReset";

// shadcn/ui
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { mutate: resetPassword, isPending } =
    useForgetPasswordReset();

  /* ================= SUBMIT ================= */
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // 🔴 Required fields
    if (!otp || !newPassword || !confirmPassword) {
      toast.error("All fields are required.");
      return;
    }

    // 🔴 Password length validation
    if (newPassword.length < 6 || newPassword.length > 8) {
      toast.error("Password must be between 6 and 8 characters.");
      return;
    }

    // 🔴 Confirm password
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    resetPassword(
      {
        email,
        otp,
        newPassword,
        confirmPassword,
      },
      {
        onSuccess: () => {
          toast.success("Password reset successfully!");
          router.push("/auth/login");
        },
        onError: (error: any) => {
          toast.error(
            error?.message || "Failed to reset password"
          );
        },
      }
    );
  }

  /* ================= UI ================= */
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md border border-border shadow-xl">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-2xl font-bold text-foreground">
            Reset Password
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter the OTP sent to your email and choose a new password
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* OTP */}
            <Input
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            {/* NEW PASSWORD */}
            <Input
              type="password"
              placeholder="New Password"
              value={newPassword}
              minLength={6}
              maxLength={8}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Password must be 6–8 characters long
            </p>

            {/* CONFIRM PASSWORD */}
            <Input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              minLength={6}
              maxLength={8}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {/* SUBMIT */}
            <Button
              type="submit"
              className="w-full"
              disabled={isPending}
            >
              {isPending ? "Resetting..." : "Reset Password"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
