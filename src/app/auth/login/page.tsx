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
    <div className="min-h-screen flex bg-background">
      {/* LEFT COLUMN - IMAGE COVER (HIDDEN ON MOBILE) */}
      <div className="hidden md:flex md:w-1/2 relative overflow-hidden bg-neutral-900">
        <img
          src="/images/login_bg.png"
          alt="Professional Chef"
          className="object-cover w-full h-full opacity-85 transition-transform duration-[10000ms] ease-linear hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/40 to-transparent z-10" />
        <div className="absolute bottom-16 left-12 lg:left-16 z-20 max-w-lg space-y-4">
          <div className="inline-block px-3 py-1.5 rounded-full bg-primary/20 border border-primary/40 text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
            Premium Hospitality
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight uppercase tracking-tight">
            Reserve Your <span className="text-primary border-b-4 border-primary/30">Elite Staff</span> <br /> In Seconds
          </h2>
          <p className="text-white/80 font-medium text-xs lg:text-sm max-w-sm leading-relaxed">
            From verified private chefs and cooks to bartenders and waitstaff - elevate your home dining and special events seamlessly.
          </p>
        </div>
      </div>

      {/* RIGHT COLUMN - FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-4 sm:p-8 md:p-12 relative overflow-hidden bg-background">
        {/* Background Glowing Accents */}
        <div className="absolute -top-36 -right-36 w-80 h-80 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-36 -left-36 w-80 h-80 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="w-full max-w-md bg-card/60 backdrop-blur-xl border border-border/10 rounded-3xl shadow-2xl p-6 xs:p-8 sm:p-10 space-y-6 relative z-10">
          
          {/* HEADER */}
          <div className="text-center space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-black text-foreground uppercase tracking-tight">
              Welcome Back
            </h1>
            <p className="text-xxs sm:text-xs text-muted-foreground font-medium">
              Login securely using your email or phone number
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* EMAIL */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Email / Phone
              </label>
              <Input
                type="text"
                placeholder="Email or phone number"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="rounded-xl border-border/20 focus:border-primary/50 transition-all duration-300"
              />
            </div>

            {/* PASSWORD */}
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Password
              </label>

              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-10 rounded-xl border-border/20 focus:border-primary/50 transition-all duration-300"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <p className="text-xs text-red-500 text-center font-semibold">
                {error}
              </p>
            )}

            {/* SUBMIT */}
            <Button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full rounded-xl font-bold uppercase tracking-wider py-5 hover:scale-[1.02] active:scale-98 transition-all duration-200 shadow-xl shadow-primary/20"
            >
              {loginMutation.isPending ? "Logging in..." : "Login"}
            </Button>
          </form>

          {/* LINKS */}
          <div className="text-center space-y-4 pt-4 border-t border-border/10">
            <div className="space-y-1.5">
              <p className="text-xs text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                  href="/auth/register"
                  className="text-primary font-bold hover:underline transition-all"
                >
                  Register
                </Link>
              </p>
              <p className="text-xs text-muted-foreground">
                Want to become a partner?{" "}
                <Link
                  href="/auth/apply-for-partner"
                  className="text-primary font-bold hover:underline transition-all"
                >
                  Apply Here
                </Link>
              </p>
            </div>

            <p className="text-xs text-muted-foreground">
              Forgot your password?{" "}
              <Link
                href="/auth/forget-password/send-otp"
                className="text-primary font-bold hover:underline transition-all"
              >
                Reset here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
