"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";

import { useLogin } from "@/hooks/auth/useLogin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const loginMutation = useLogin();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // ✅ added
  const [error, setError] = useState<string | null>(null);

  /* ---------------- LOGIN HANDLER ---------------- */
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!identifier || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      const res = await loginMutation.mutateAsync({
        identifier,
        password,
      });

      const data = res?.data;

      if (!data?.user) {
        setError(data?.message || "Invalid login response");
        return;
      }

      toast.success("Logged in successfully!");

      const role = data.user.role;

      if (role === "CUSTOMER") router.push("/");
      else if (role === "PARTNER") router.push("/partner/dashboard");
      else if (role === "ADMIN") router.push("/admin/dashboard");
      else router.push("/");

      router.refresh();
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Login failed";
      setError(msg);
      toast.error(msg);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-xl p-8 space-y-6">

        {/* HEADER */}
        <div className="text-center space-y-1">
          <h1 className="text-3xl font-extrabold text-foreground">
            Welcome Back
          </h1>
          <p className="text-sm text-muted-foreground">
            Login using your email & password
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-4">

          {/* EMAIL */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground">
              Email
            </label>
            <Input
              type="text"
              placeholder="Email or phone number"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />

          </div>

          {/* PASSWORD */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground">
              Password
            </label>

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <p className="text-sm text-red-500 text-center">
              {error}
            </p>
          )}

          {/* SUBMIT */}
          <Button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full"
          >
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </Button>
        </form>

        {/* LINKS */}
        <div className="text-center space-y-4 pt-4 border-t border-border">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link
                href="/auth/register"
                className="text-primary font-medium hover:underline"
              >
                Register
              </Link>
            </p>
            <p className="text-sm text-muted-foreground">
              Want to become a partner?{" "}
              <Link
                href="/auth/apply-for-partner"
                className="text-primary font-medium hover:underline"
              >
                Apply Here
              </Link>
            </p>
          </div>

          <p className="text-sm text-muted-foreground">
            Forgot your password?{" "}
            <Link
              href="/auth/forget-password/send-otp"
              className="text-primary font-medium hover:underline"
            >
              Reset here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
