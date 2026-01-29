"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";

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

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  /* ================= SUBMIT ================= */
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !phone || !password || !confirmPass) {
      toast.error("All fields are required.");
      return;
    }

    if (password.length < 6 || password.length > 8) {
      toast.error("Password must be between 6 and 8 characters.");
      return;
    }

    if (password !== confirmPass) {
      toast.error("Passwords do not match.");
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

      if (data?.redirect) {
        const redirectUrl =
          data.redirect === "/auth/verify-email"
            ? `${data.redirect}?email=${encodeURIComponent(email)}`
            : data.redirect;

        router.push(redirectUrl);
      }
    } catch (err: any) {
      toast.error(err?.message || "Registration failed");
    }
  };

  /* ================= UI ================= */
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md border border-border shadow-xl">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-3xl font-extrabold text-foreground">
            Create Account
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Register to continue using the platform
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <form onSubmit={handleRegister} className="space-y-3">

            {/* NAME */}
            <div className="space-y-1">
              <Label>Full Name</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rahul Sharma"
              />
            </div>

            {/* PHONE */}
            <div className="space-y-1">
              <Label>Phone</Label>
              <Input
                type="tel"
                value={phone}
                maxLength={10}
                placeholder="9876543210"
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
                placeholder="rahul@example.com"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div className="space-y-1">
              <Label>Password</Label>

              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  minLength={6}
                  maxLength={8}
                  placeholder="******"
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <p className="text-xs text-muted-foreground">
                Password must be 6–8 characters long
              </p>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="space-y-1">
              <Label>Confirm Password</Label>

              <div className="relative">
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPass}
                  minLength={6}
                  maxLength={8}
                  placeholder="******"
                  onChange={(e) => setConfirmPass(e.target.value)}
                  className="pr-10"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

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
