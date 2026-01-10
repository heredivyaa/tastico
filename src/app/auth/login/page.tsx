"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useLogin } from "@/hooks/auth/useLogin";
import { toast } from "react-toastify";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const loginMutation = useLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  /* ---------------- LOGIN HANDLER ---------------- */
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      const res = await loginMutation.mutateAsync({
        email,
        password,
      });

      const data = res?.data;

      if (!data?.user) {
        setError(data?.message || "Invalid login response");
        return;
      }

      toast.success("Logged in successfully!");

      // 🎯 Role-based redirect
      const role = data.user.role;

      if (role === "CUSTOMER") {
        router.push("/user/dashboard/profile");
      } else if (role === "PARTNER") {
        router.push("/partner/dashboard");
      } else if (role === "ADMIN") {
        router.push("/admin/dashboard");
      } else {
        router.push("/");
      }
      // 🔄 Refresh layout (Navbar, auth state, etc.)
      router.refresh();

    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Login failed"
      );
      toast.error(err?.response?.data?.message ||
        err?.message ||
        "Login failed")
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2b0010] via-[#400018] to-[#800020] px-4">
      <div className="w-full max-w-md bg-white/95 rounded-2xl shadow-xl p-8 border border-[#800020]/20">

        <h1 className="text-3xl font-extrabold text-center text-[#800020]">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 text-sm mb-6">
          Login using your email & password
        </p>

        <form onSubmit={handleLogin} className="space-y-5">

          {/* EMAIL */}
          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full px-4 py-2 border text-black rounded-lg focus:ring-2 focus:ring-[#800020]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 border text-black rounded-lg focus:ring-2 focus:ring-[#800020]"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* ERROR */}
          {error && (
            <p className="text-red-600 text-sm text-center">{error}</p>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full py-2 bg-[#800020] text-white rounded-lg hover:bg-[#a00030] transition disabled:opacity-50"
          >
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </button>
        </form>

        <div>
          <p className="text-center text-gray-500 text-sm mt-4">
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/register"
              className="text-[#800020] font-semibold"
            >
              Register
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
      </div>
    </div>
  );
}
