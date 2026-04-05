"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { toast } from "react-toastify";
import { Eye, EyeOff, User, Mail, Phone, Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useRegister } from "@/hooks/auth/useRegister";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !email || !phone || !password || !confirmPass) {
      setError("All fields are required.");
      return;
    }

    if (password.length < 6 || password.length > 8) {
      setError("Password must be between 6 and 8 characters.");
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

      toast.success("Account created! Welcome to Tastico.");

      if (data?.redirect) {
        const redirectUrl =
          data.redirect === "/auth/verify-email"
            ? `${data.redirect}?email=${encodeURIComponent(email)}`
            : data.redirect;
        router.push(redirectUrl);
      }
    } catch (err: any) {
      setError(err?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      
      {/* Background Animated Accents */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[20%] left-[10%] w-[35%] h-[35%] bg-primary/5 blur-[100px] rounded-full animate-pulse delay-1000" />
      </div>

      {/* CORE CONTAINER */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[1100px] py-2 grid lg:grid-cols-2 gap-0 bg-card/10 backdrop-blur-3xl overflow-hidden rounded-sm border border-primary/10 shadow-[0_40px_100px_rgba(0,0,0,0.2)]"
      >
        
        {/* LEFT COMPONENT - VALUE PROP */}
        <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden lg:flex flex-col justify-between p-16 bg-primary/5"
        >
          <div className="space-y-16">
            <Link href="/" className="inline-block relative w-[180px] h-12">
              <Image src="/tasticologo.png" alt="TASTICO" fill className="object-contain" />
            </Link>

            <div className="space-y-8">
               <h2 className="text-5xl font-black leading-[1.1] tracking-tight text-foreground">
                  Welcome to <span className="text-primary italic">Tastico</span> <br />
                  Family
               </h2>
               <div className="space-y-5">
                  {[
                    "Direct Booking of verified staff",
                    "Easy Event Planning",
                    "Safe & Secure Payments",
                    "Join our growing community"
                  ].map((text, i) => (
                    <motion.div 
                      key={text}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="flex items-center gap-4 text-foreground/80 font-bold tracking-tight"
                    >
                      <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                         <ShieldCheck size={18} className="text-primary" />
                      </div>
                      {text}
                    </motion.div>
                  ))}
               </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                  </div>
                ))}
             </div>
             <p className="text-muted-foreground text-xs font-bold uppercase tracking-wider">Join 2,400+ Premium Members</p>
          </div>
        </motion.div>

        {/* RIGHT COMPONENT - REGISTER FORM */}
        <div className="flex flex-col justify-center p-8 sm:p-14 lg:border-l lg:border-primary/5 max-h-[90vh] lg:max-h-none overflow-y-auto custom-scrollbar">
            
            {/* LOGO (FOR MOBILE) */}
            <div className="lg:hidden flex justify-center mb-8">
               <Image src="/tasticologo.png" alt="TASTICO" width={160} height={40} className="object-contain" />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="space-y-8"
            >
              <div className="space-y-2 text-center">
                <h1 className="text-3xl font-black uppercase tracking-tight text-foreground">Create Account</h1>
                <p className="text-muted-foreground text-sm font-medium">Start your journey into premium hospitality</p>
              </div>

              <form onSubmit={handleRegister} className="space-y-4">
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* FULL NAME */}
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/50 px-1">Full Name</label>
                    <div className="relative group">
                       <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors">
                          <User size={16} className="text-muted-foreground" />
                       </div>
                       <Input
                        type="text"
                        placeholder="Enter Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="pl-11 py-6 bg-primary/5 border-primary/10 focus:border-primary/40 focus:ring-4 focus:ring-primary/10 rounded-2xl transition-all font-medium"
                      />
                    </div>
                  </div>

                  {/* IDENTIFIER / EMAIL */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/50 px-1">Email Address</label>
                    <div className="relative group">
                       <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors">
                          <Mail size={16} className="text-muted-foreground" />
                       </div>
                       <Input
                        type="email"
                        placeholder="Enter your Mail Id"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-11 py-6 bg-primary/5 border-primary/10 focus:border-primary/40 focus:ring-4 focus:ring-primary/10 rounded-2xl transition-all font-medium"
                      />
                    </div>
                  </div>

                  {/* PHONE */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/50 px-1">Phone Number</label>
                    <div className="relative group">
                       <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors">
                          <Phone size={16} className="text-muted-foreground" />
                       </div>
                       <Input
                        type="tel"
                        maxLength={10}
                        placeholder="Enter your Ph. Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                        className="pl-11 py-6 bg-primary/5 border-primary/10 focus:border-primary/40 focus:ring-4 focus:ring-primary/10 rounded-2xl transition-all font-medium"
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
                        placeholder="6 to 8 digits"
                        value={password}
                        minLength={6}
                        maxLength={8}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-11 py-6 bg-primary/5 border-primary/10 focus:border-primary/40 focus:ring-4 focus:ring-primary/10 rounded-2xl transition-all font-medium pr-12"
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* CONFIRM PASSWORD */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/50 px-1">Confirm Password</label>
                    <div className="relative group">
                       <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none group-focus-within:text-primary transition-colors">
                          <Lock size={16} className="text-muted-foreground" />
                       </div>
                       <Input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Re-enter Password"
                        value={confirmPass}
                        minLength={6}
                        maxLength={8}
                        onChange={(e) => setConfirmPass(e.target.value)}
                        className="pl-11 py-6 bg-primary/5 border-primary/10 focus:border-primary/40 focus:ring-4 focus:ring-primary/10 rounded-2xl transition-all font-medium pr-12"
                      />
                      <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {error && (
                    <motion.p 
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-[11px] font-black text-red-500 bg-red-500/10 p-3 rounded-2xl border border-red-500/20 text-center"
                    >
                      {error}
                    </motion.p>
                  )}
                </AnimatePresence>

                <Button
                  disabled={registerMutation.isPending}
                  className="w-full h-14 bg-primary text-primary-foreground font-black text-sm uppercase tracking-widest rounded-2xl hover:scale-[1.01] transition-all shadow-[0_12px_32px_rgba(var(--primary-rgb),0.2)] group"
                >
                   {registerMutation.isPending ? "Creating Account..." : (
                     <span className="flex items-center gap-2">
                       Create Account <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                     </span>
                   )}
                </Button>
              </form>

              <div className="text-center pt-4 space-y-4">
                <p className="text-xs text-muted-foreground font-medium">Already have a premium account?</p>
                <Link href="/auth/login" className="inline-flex items-center gap-2 h-10 px-8 border border-primary/20 text-foreground text-[10px] font-black uppercase tracking-widest rounded-full hover:bg-primary/5 transition-all">
                   Proceed to Login
                </Link>
                
                <div className="pt-2">
                   <Link href="/auth/apply-for-partner" className="text-[10px] font-black text-primary hover:text-foreground transition-colors uppercase tracking-[0.2em] border-b border-primary/30">
                      Become a Verified Partner
                   </Link>
                </div>
              </div>
            </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
