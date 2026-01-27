"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";

import { useVerifyEmailOtp } from "@/hooks/auth/useVerifyEmailOtp";
import { useSendEmailOtp } from "@/hooks/auth/useSendEmailOtp";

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

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState<string | null>(null);

  const verifyMutation = useVerifyEmailOtp();
  const resendMutation = useSendEmailOtp();

  /* ---------------- REDIRECT IF EMAIL MISSING ---------------- */
  useEffect(() => {
    if (!email) router.replace("/auth/login");
  }, [email, router]);

  /* ---------------- COUNTDOWN TIMER ---------------- */
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  /* ---------------- VERIFY OTP ---------------- */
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
          router.refresh();
        },
        onError: (err: any) => {
          const msg =
            err?.response?.data?.message || "Invalid OTP";
          setError(msg);
          toast.error(msg);
        },
      }
    );
  };

  /* ---------------- RESEND OTP ---------------- */
  const resendOtp = () => {
    setError(null);

    resendMutation.mutate(
      { email: email! },
      {
        onSuccess: () => {
          toast.info("OTP resent successfully");
          setTimer(60);
        },
        onError: () =>
          toast.error("Failed to resend OTP"),
      }
    );
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md border border-border shadow-xl">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-3xl font-extrabold text-foreground">
            Verify Your Email
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            A 6-digit OTP has been sent to{" "}
            <span className="font-medium text-foreground">
              {email}
            </span>
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={verifyOtp} className="space-y-4">

            {/* OTP INPUT */}
            <Input
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ""))
              }
              className="text-center tracking-widest text-lg"
            />

            {/* ERROR */}
            {error && (
              <p className="text-sm text-error-500 text-center">
                {error}
              </p>
            )}

            {/* SUBMIT */}
            <Button
              type="submit"
              className="w-full"
              disabled={verifyMutation.isPending}
            >
              {verifyMutation.isPending
                ? "Verifying..."
                : "Verify Email"}
            </Button>
          </form>

          {/* RESEND */}
          <div className="text-center">
            {timer > 0 ? (
              <p className="text-sm text-muted-foreground">
                Resend OTP in {timer}s
              </p>
            ) : (
              <button
                onClick={resendOtp}
                disabled={resendMutation.isPending}
                className="text-primary font-medium hover:underline disabled:opacity-50"
              >
                {resendMutation.isPending
                  ? "Sending..."
                  : "Resend OTP"}
              </button>
            )}
          </div>

          <p className="text-center text-sm text-muted-foreground">
            Enter the OTP to verify and continue.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
