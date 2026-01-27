"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";

import { useRegister } from "@/hooks/auth/useRegister";

// shadcn/ui
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function RegisterPage() {
  const router = useRouter();
  const registerMutation = useRegister();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError] = useState<string | null>(null);

  /* ================= SUBMIT ================= */
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !email || !phone || !password || !confirmPass) {
      setError("All fields are required.");
      return;
    }

    if (password !== confirmPass) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const data = await registerMutation.mutateAsync({
        name,
        email,
        phone,
        password,
      });

      toast.success("Registration successful!");

      // ✅ Backend-driven redirect
      if (data.redirect) {
        const url =
          data.redirect === "/auth/verify-email"
            ? `${data.redirect}?email=${encodeURIComponent(email)}`
            : data.redirect;

        router.push(url);
      }
    } catch (err: any) {
      const msg = err?.message || "Registration failed";
      setError(msg);
      toast.error(msg);
    }
  };

  /* ================= UI ================= */
  return (
    <div className="min-h-screen flex  items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md  border border-border shadow-xl">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-3xl font-extrabold text-foreground">
            Create Account
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Register to continue using the platform
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <form onSubmit={handleRegister} className="space-y-2">

            {/* NAME */}
            <div className="space-y-1">
              <Label>Full Name</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* PHONE */}
            <div className="space-y-1">
              <Label>Phone</Label>
              <Input
                type="tel"
                value={phone}
                maxLength={10}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, ""))
                }
              />
            </div>

            {/* EMAIL */}
            <div className="space-y-1">
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div className="space-y-1">
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="space-y-1">
              <Label>Confirm Password</Label>
              <Input
                type="password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
              />
            </div>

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
              disabled={registerMutation.isPending}
            >
              {registerMutation.isPending
                ? "Creating Account..."
                : "Register"}
            </Button>
          </form>

          {/* LINKS */}
          <div className="space-y-2">
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-primary font-medium hover:underline"
              >
                Login
              </Link>
            </p>

            <p className="text-center text-sm text-muted-foreground">
              Forgot your password?{" "}
              <Link
                href="/auth/forget-password/send-otp"
                className="text-primary font-medium hover:underline"
              >
                Reset here
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
