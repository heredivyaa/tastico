"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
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
import Link from "next/link";
import { toast } from "react-toastify";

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
      setError(err?.message || "Registration failed");
      toast.error(err?.message || "Registration failed");
    }
  };

  /* ================= UI ================= */

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2b0010] via-[#400018] to-[#800020] px-4">
      <Card className="w-full max-w-md shadow-xl border border-[#800020]/20">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-[#800020]">
            Create Account
          </CardTitle>
          <CardDescription>
            Register to continue using the platform
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">

            <div className="space-y-1">
              <Label>Full Name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="space-y-1">
              <Label>Phone</Label>
              <Input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                maxLength={10}
              />

            </div>

            <div className="space-y-1">
              <Label>Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <Label>Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <Label>Confirm Password</Label>
              <Input
                type="password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 text-center">{error}</p>
            )}

            <Button
              type="submit"
              className="w-full bg-[#800020] hover:bg-[#a00030]"
              disabled={registerMutation.isPending}
            >
              {registerMutation.isPending
                ? "Creating Account..."
                : "Register"}
            </Button>
          </form>

          <div>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="text-[#800020] font-semibold hover:underline"
              >
                Login
              </Link>
            </p>
            <p className="text-center text-gray-500 text-sm mt-2">
              Forgot your password?{" "}
              <Link
                href="/auth/forget-password/send-otp"
                className="text-[#800020] font-semibold"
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
