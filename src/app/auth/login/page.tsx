"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { toast } from "react-toastify";
import { Eye, EyeOff, Lock, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useLogin } from "@/hooks/auth/useLogin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const loginMutation = useLogin();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!identifier || !password) {
      setError("Please enter your credentials");
      return;
    }

    try {
      const res = await loginMutation.mutateAsync({ identifier, password });
      const data = res?.data;

      if (!data?.user) {
        setError(data?.message || "Authentication failed");
        return;
      }

      toast.success("Welcome back to Tastico!");
      const role = data.user.role;
      if (role === "CUSTOMER") router.push("/");
      else if (role === "PARTNER") router.push("/partner/dashboard");
      else if (role === "ADMIN") router.push("/admin/dashboard");
      else router.push("/");

      router.refresh();
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || "Login failed";
      setError(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      
      {/* Background Glows for Depth */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[30%] h-[30%] bg-primary/10 blur-[100px] rounded-full animate-pulse" />
        <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[30%] bg-primary/5 blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* FIXED: Using Theme's Background by staying transparent or using background-background */}
      
      {/* CORE CONTAINER */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-[1000px] grid lg:grid-cols-2 gap-0 bg-card/10 backdrop-blur-3xl overflow-hidden rounded-md border border-primary/10 shadow-[0_32px_80px_rgba(0,0,0,0.15)]"
      >
        
        {/* LEFT COMPONENT - VALUE PROP (Desktop only) */}
        <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden lg:flex flex-col justify-between p-16 bg-primary/5"
        >
          <div className="space-y-12">
            <Link href="/" className="inline-block relative w-[180px] h-12">
              <Image src="/tasticologo.png" alt="TASTICO" fill className="object-contain" />
            </Link>

            <div className="space-y-6">
               <h2 className="text-5xl font-black leading-tight tracking-tight text-foreground">
                  Elevate Your <span className="text-primary italic">Service</span> <br />
                  Standards
               </h2>
               <div className="space-y-4">
                  {[
                    "Expert Private Chefs",
                    "Professional Service Teams",
                    "Customized Dining Events",
                    "Verified Profile Network"
                  ].map((text, i) => (
                    <motion.div 
                      key={text}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex items-center gap-3 text-foreground/70 font-bold tracking-tight"
                    >
                      <CheckCircle2 size={18} className="text-primary" />
                      {text}
                    </motion.div>
                  ))}
               </div>
            </div>
          </div>

          <p className="text-muted-foreground text-sm font-medium">
             Serving Premium Hospitality Since 2026.
          </p>
        </motion.div>

        {/* RIGHT COMPONENT - FORM */}
        <div className="flex flex-col justify-center p-8 sm:p-14 lg:border-l lg:border-primary/5">
            
            {/* LOGO (Always visible or shared) */}
            <div className="flex justify-center mb-10">
               <Image src="/tasticologo.png" alt="TASTICO" width={180} height={40} className="object-contain" />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
            >
              <div className="space-y-1 text-center">
                <h1 className="text-3xl font-black uppercase tracking-tight text-foreground">Welcome Back</h1>
                <p className="text-muted-foreground text-xs font-semibold">Login to your account</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                
                <div className="space-y-4 font-body">
                   {/* IDENTIFIER */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/50 px-1">Email or Mobile Number</label>
                    <div className="relative group">
                       <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors">
                          <Mail size={16} className="text-muted-foreground" />
                       </div>
                       <Input
                        type="text"
                        placeholder="Enter Email or Phone"
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        className="pl-11 py-6 bg-primary/5 border-primary/10 focus:border-primary/40 focus:ring-4 focus:ring-primary/10 rounded-2xl transition-all font-medium placeholder:text-muted-foreground/30"
                      />
                    </div>
                  </div>

                  {/* PASSWORD */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/50 px-1">Password</label>
                    <div className="relative group">
                       <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors">
                          <Lock size={16} className="text-muted-foreground" />
                       </div>
                       <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-11 py-6 bg-primary/5 border-primary/10 focus:border-primary/40 focus:ring-4 focus:ring-primary/10 rounded-2xl transition-all font-medium placeholder:text-muted-foreground/30"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center px-1">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" className="w-4 h-4 rounded border-primary/10 bg-primary/5 text-primary focus:ring-primary/40" />
                    <span className="text-xs text-muted-foreground font-medium">Keep me signed in</span>
                  </div>
                  <Link href="/auth/forget-password/send-otp" className="text-xs text-primary font-bold hover:underline">
                    Reset Password?
                  </Link>
                </div>

                <AnimatePresence mode="wait">
                  {error && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-[11px] font-bold text-red-500 bg-red-500/10 p-3 rounded-xl border border-red-500/20 text-center"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <Button
                  disabled={loginMutation.isPending}
                  className="w-full h-14 bg-primary text-primary-foreground font-black text-sm uppercase tracking-widest rounded-2xl hover:scale-[1.01] transition-all shadow-[0_12px_32px_rgba(var(--primary-rgb),0.2)] group"
                >
                   {loginMutation.isPending ? "Checking..." : (
                     <span className="flex items-center gap-2">
                       Login Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                     </span>
                   )}
                </Button>
              </form>

              <div className="text-center pt-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-px w-full bg-primary/10" />
                  <span className="text-[10px] font-black text-muted-foreground uppercase whitespace-nowrap">New to Tastico?</span>
                  <div className="h-px w-full bg-primary/10" />
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link href="/auth/register" className="h-11 px-8 border border-primary/20 text-foreground text-xs font-black rounded-full flex items-center justify-center hover:bg-primary/5 transition-all">
                       Register Account
                    </Link>
                    <Link href="/auth/apply-for-partner" className="h-11 px-8 bg-primary/10 text-primary text-xs font-black rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                       Register as Partner
                    </Link>
                </div>
              </div>
            </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
