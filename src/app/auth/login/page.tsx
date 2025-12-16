"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.service";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      // 🔥 Using authService instead of axios
      const res = await authService.login({ email, password });
      console.log(res);

      if (res?.data.user) {
        console.log(res.data.user);

        // Refresh layout (Navbar will update)
        router.refresh();

        // Small delay before redirect
        setTimeout(() => {
          if (res.data.user.role === "CUSTOMER") {
            router.push("/user/profile/index");
          } else if (res.data.user.role === "PARTNER") {
            router.push("/partner/dashboard");
          } else if (res.data.user.role === "ADMIN") {
            router.push("/admin/dashboard");
          } else {
            router.push("/");
          }
        }, 100);
      } else {
        setError("Invalid login response");
      }

    } catch (err: any) {
      console.log(err);
      setError(err?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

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

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-[#800020] text-white rounded-lg hover:bg-[#a00030] transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-4">
          Don't have an account?{" "}
          <a href="/auth/register" className="text-[#800020] font-semibold">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
