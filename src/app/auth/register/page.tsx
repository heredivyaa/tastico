"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.service";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !email || !phone || !password) {
      return setError("All fields are required.");
    }

    if (password !== confirmPass) {
      return setError("Passwords do not match.");
    }

    try {
      setLoading(true);

      // 🔥 Use authService instead of axios
      const res = await authService.register({
        name,
        email,
        phone,
        password,
      });

      if (res?.data.success) {
        // Redirect to email verification page
        router.push(`/auth/verify-email?email=${encodeURIComponent(email)}`);
      }

    } catch (err: any) {
      console.log(err);
      setError(err?.response?.data?.error || err?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2b0010] via-[#400018] to-[#800020] px-4">
      <div className="w-full max-w-md bg-white/95 rounded-2xl shadow-xl p-8 border border-[#800020]/20">

        <h1 className="text-3xl font-extrabold text-center text-[#800020]">
          Create Account
        </h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          Register to continue using the platform
        </p>

        <form onSubmit={handleRegister} className="space-y-5">

          <div>
            <label className="block text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 border text-black rounded-lg focus:ring-2 focus:ring-[#800020]"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Phone</label>
            <input
              type="text"
              placeholder="9876543210"
              className="w-full px-4 py-2 border text-black rounded-lg focus:ring-2 focus:ring-[#800020]"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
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

          <div>
            <label className="block text-gray-700 mb-1">Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 border text-black rounded-lg focus:ring-2 focus:ring-[#800020]"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
            />
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-[#800020] text-white rounded-lg hover:bg-[#a00030] transition disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-4">
          Already have an account?{" "}
          <a href="/auth/login" className="text-[#800020] font-semibold">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
