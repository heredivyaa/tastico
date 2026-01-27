"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import useForgetPasswordSendOtp from "@/hooks/auth/useForgetPasswordSendOtp";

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
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md border border-border shadow-xl">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-2xl font-bold text-foreground">
            Forgot Password
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter your email or phone number to receive an OTP
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* IDENTIFIER */}
            <Input
              placeholder="Email or Phone"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />

            {/* ERROR */}
            {error && (
              <p className="text-sm text-error-500 text-center">
                {(error as Error).message}
              </p>
            )}

            {/* SUBMIT */}
            <Button
              type="submit"
              className="w-full"
              disabled={isPending}
            >
              {isPending ? "Sending OTP..." : "Send OTP"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
