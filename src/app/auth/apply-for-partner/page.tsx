"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Check, Mail, Lock, Smartphone, CreditCard, ShieldCheck, Loader2, ArrowRight } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useCities } from "@/hooks/useCities";
import { useMenuCuisines } from "@/hooks/admin/menu/useMenuItem";
import api from "@/lib/api";

// Sub-components (Simplified for single-page feel)
import Step1Account from "@/components/auth/apply-for-partner/Step1Account";
import Step2Professional from "@/components/auth/apply-for-partner/Step2Professional";
import Step3Location from "@/components/auth/apply-for-partner/Step3Location";
import Step4Kyc from "@/components/auth/apply-for-partner/Step4Kyc";

// TanStack Query Hooks
import { useRegisterPartner } from "@/hooks/auth/useRegisterPartner";
import { useVerifyPartnerEmail } from "@/hooks/auth/useVerifyPartnerEmail";
import { usePartnerApplyStatus } from "@/hooks/user/usePartnerApplyStatus";
import { useCreatePartnerOrder, useVerifyPartnerPayment } from "@/hooks/payment/usePartnerPayment";

const SERVICE_CATEGORIES = ["CHEF", "COOK", "BARTENDER", "WAITER", "CLEANER", "SINGER"];

type ViewState = "FILL_FORM" | "VERIFY_OTP" | "PAYMENT_STEP";

export default function UnifiedPartnerRegistration() {
    const router = useRouter();
    const { data: citiesData } = useCities();
    const cities = citiesData?.cities ?? [];
    const { data: cuisines = [] } = useMenuCuisines();

    const [view, setView] = useState<ViewState>("FILL_FORM");
    const [otp, setOtp] = useState("");
    const [profileId, setProfileId] = useState("");

    // Hook Instantiation
    const registerMutation = useRegisterPartner();
    const verifyOtpMutation = useVerifyPartnerEmail();
    const applyStatusQuery = usePartnerApplyStatus();
    const createOrderMutation = useCreatePartnerOrder();
    const verifyPaymentMutation = useVerifyPartnerPayment();

    const isGlobalLoading =
        registerMutation.isPending ||
        verifyOtpMutation.isPending ||
        createOrderMutation.isPending ||
        verifyPaymentMutation.isPending;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        yearsOfExperience: "",
        expertise: "",
        serviceCategories: [] as string[],
        skillDetail: "",
        line1: "",
        pinCode: "",
        cityId: "",
        state: "",
        country: "India",
        aadhaarNumber: "",
        panNumber: "",
        bankAccountNumber: "",
        ifscCode: "",
        upiId: "",
    });

    const [files, setFiles] = useState<{
        profilePicture?: File;
        aadhaarFront?: File;
        aadhaarBack?: File;
        idProof?: File;
    }>({});

    const [previews, setPreviews] = useState<{
        profilePicture?: string;
        aadhaarFront?: string;
        aadhaarBack?: string;
        idProof?: string;
    }>({});

    // Auto-fill state
    useEffect(() => {
        if (formData.cityId && cities.length > 0) {
            const city = cities.find((c: any) => c.id === formData.cityId);
            if (city) setFormData(p => ({ ...p, state: city.state }));
        }
    }, [formData.cityId, cities]);

    const handleInputChange = (e: any) => {
        const { name, value } = e.target;
        setFormData(p => ({ ...p, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setFiles(p => ({ ...p, [key]: file }));
        const reader = new FileReader();
        reader.onloadend = () => setPreviews(p => ({ ...p, [key]: reader.result as string }));
        reader.readAsDataURL(file);
    };

    const toggleCategory = (cat: string) => {
        setFormData(p => ({
            ...p,
            serviceCategories: p.serviceCategories.includes(cat)
                ? p.serviceCategories.filter(c => c !== cat)
                : [...p.serviceCategories, cat]
        }));
    };

    /* ---------------- ACTION: REGISTER ---------------- */
    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (formData.password !== formData.confirmPassword) return toast.error("Passwords do not match");
        if (!files.aadhaarFront || !files.aadhaarBack || !files.idProof) {
            return toast.error("Identity documents and Professional proof are required");
        }

        const fd = new FormData();
        Object.entries(formData).forEach(([k, v]) => {
            if (Array.isArray(v)) fd.append(k, JSON.stringify(v));
            else fd.append(k, v);
        });
        if (files.profilePicture) fd.append("profilePicture", files.profilePicture);
        if (files.aadhaarFront) fd.append("aadhaarFront", files.aadhaarFront);
        if (files.aadhaarBack) fd.append("aadhaarBack", files.aadhaarBack);
        if (files.idProof) fd.append("idProof", files.idProof);

        registerMutation.mutate(fd, {
            onSuccess: (res: any) => {
                if (res.success) {
                    toast.success(res.message);
                    
                    if (res.action === "PAYMENT_PENDING") {
                        // They are already verified, they just need to log in to pay
                        toast.info("Please login to complete your payment");
                        router.push("/auth/login");
                        return;
                    }

                    if (res.action === "VERIFY_EMAIL") {
                        // Ensure the email state is synced if it came from the existing user
                        if (res.data?.email) {
                            setFormData(prev => ({ ...prev, email: res.data.email }));
                        }
                    }

                    setView("VERIFY_OTP");
                }
            },
            onError: (err: any) => {
                toast.error(err.message || "Registration failed");
            }
        });
    };

    /* ---------------- ACTION: VERIFY OTP ---------------- */
    const handleVerifyOtp = async () => {
        if (otp.length !== 6) return toast.warning("Enter 6-digit OTP");

        verifyOtpMutation.mutate({ email: formData.email, otp }, {
            onSuccess: async (res: any) => {
                if (res.success) {
                    toast.success("Identity verified!");

                    try {
                        const status = await applyStatusQuery.refetch();
                        if (status.data?.success) {
                            setProfileId(status.data.data.profileId);
                            setView("PAYMENT_STEP");
                        }
                    } catch (err) {
                        toast.error("Failed to fetch application status");
                    }
                }
            },
            onError: (err: any) => {
                toast.error(err.message || "OTP Verification failed");
            }
        });
    };

    /* ---------------- ACTION: PAYMENT ---------------- */
    const handlePayment = async () => {
        createOrderMutation.mutate(undefined, {
            onSuccess: (res: any) => {
                const { orderId, amount, currency, razorpayKey } = res.data;

                const rzp = new (window as any).Razorpay({
                    key: razorpayKey,
                    amount,
                    currency,
                    name: "TASTICO",
                    description: "Partner Onboarding Fee",
                    order_id: orderId,
                    handler: async (response: any) => {
                        verifyPaymentMutation.mutate({
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature,
                        }, {
                            onSuccess: () => {
                                toast.success("Onboarding complete!");
                                router.push("/partner/dashboard");
                            },
                            onError: () => {
                                toast.error("Payment verification failed");
                            }
                        });
                    },
                    theme: { color: "#A0151F" }
                });
                rzp.open();
            },
            onError: (err: any) => {
                toast.error(err.message || "Payment initiation failed");
            }
        });
    };

    return (
        <div className="min-h-screen bg-muted/30 py-12 px-4 selection:bg-primary/10">
            <div className="max-w-4xl mx-auto">

                {/* SUMMARY PROGRESS HEADER */}
                <div className="mb-10 text-center space-y-3">
                    <h1 className="text-4xl font-extrabold text-foreground tracking-tight sm:text-5xl">
                        Partner Enrolment
                    </h1>
                    <div className="flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground">
                        <span className={view === "FILL_FORM" ? "text-primary flex items-center gap-1" : ""}>
                            Fill Details {view !== "FILL_FORM" && <Check size={14} className="text-green-500" />}
                        </span>
                        <div className="w-8 h-[1px] bg-border" />
                        <span className={view === "VERIFY_OTP" ? "text-primary flex items-center gap-1" : ""}>
                            Verify Identity {view === "PAYMENT_STEP" && <Check size={14} className="text-green-500" />}
                        </span>
                        <div className="w-8 h-[1px] bg-border" />
                        <span className={view === "PAYMENT_STEP" ? "text-primary" : ""}>Payment & Activate</span>
                    </div>
                </div>

                {/* 1. FILL FORM VIEW */}
                {view === "FILL_FORM" && (
                    <form onSubmit={handleRegister} className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
                        <Card className="shadow-xl border-border bg-card rounded-[2rem] overflow-hidden">
                            <CardHeader className="bg-primary/5 border-b border-primary/10 py-8 text-center">
                                <CardTitle className="text-2xl font-bold">Comprehensive Partner Profile</CardTitle>
                                <CardDescription>Join our network of elite hospitality professionals</CardDescription>
                            </CardHeader>
                            <CardContent className="p-8 sm:p-12 space-y-12">
                                <section>
                                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Lock className="w-5 h-5 text-primary" /> Account Authentication</h3>
                                    <Step1Account formData={formData} handleInputChange={handleInputChange} />
                                </section>

                                <hr className="border-border/50" />

                                <section>
                                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-primary" /> Professional Background</h3>
                                    <Step2Professional
                                        formData={formData}
                                        handleInputChange={handleInputChange}
                                        cuisines={cuisines}
                                        serviceCategories={SERVICE_CATEGORIES}
                                        toggleCategory={toggleCategory}
                                    />
                                </section>

                                <hr className="border-border/50" />

                                <section>
                                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Smartphone className="w-5 h-5 text-primary" /> Service Location</h3>
                                    <Step3Location formData={formData} handleInputChange={handleInputChange} cities={cities} />
                                </section>

                                <hr className="border-border/50" />

                                <section>
                                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Check className="w-5 h-5 text-primary" /> KYC & Verification</h3>
                                    <Step4Kyc formData={formData} handleInputChange={handleInputChange} handleFileChange={handleFileChange} previews={previews} />
                                </section>

                                <div className="pt-8">
                                    <Button type="submit" disabled={isGlobalLoading} className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl shadow-primary/25 transition-transform active:scale-[0.98]">
                                        {isGlobalLoading ? <Loader2 className="animate-spin mr-2" /> : <><Check className="mr-2" /> Register & Continue</>}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </form>
                )}

                {/* 2. VERIFY OTP VIEW */}
                {view === "VERIFY_OTP" && (
                    <div className="max-w-md mx-auto animate-in slide-in-from-bottom-8 duration-500">
                        <Card className="shadow-2xl border-border rounded-[2rem]">
                            <CardHeader className="text-center pb-2 pt-10">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Mail className="w-8 h-8 text-primary" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Verify Email</CardTitle>
                                <CardDescription>We've sent a 6-digit code to <b>{formData.email}</b></CardDescription>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                <div className="space-y-2">
                                    <Label>Enter OTP</Label>
                                    <Input
                                        type="text"
                                        maxLength={6}
                                        className="h-14 text-center text-2xl tracking-[1em] font-bold rounded-xl"
                                        placeholder="000000"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                    />
                                </div>
                                <Button onClick={handleVerifyOtp} disabled={isGlobalLoading} className="w-full h-12 rounded-xl text-md font-bold">
                                    {isGlobalLoading ? <Loader2 className="animate-spin" /> : "Verify Code"}
                                </Button>
                                <p className="text-center text-xs text-muted-foreground mt-4">
                                    Didn't receive code? <button type="button" className="text-primary font-bold hover:underline">Resend</button>
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* 3. PAYMENT VIEW */}
                {view === "PAYMENT_STEP" && (
                    <div className="max-w-md mx-auto animate-in slide-in-from-bottom-8 duration-500">
                        <Card className="shadow-2xl border-border rounded-[2rem] border-primary/20">
                            <CardHeader className="text-center pb-2 pt-10">
                                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CreditCard className="w-8 h-8 text-green-600" />
                                </div>
                                <CardTitle className="text-2xl font-bold">Activate Profile</CardTitle>
                                <CardDescription>Secure your spot on the platform</CardDescription>
                            </CardHeader>
                            <CardContent className="p-8 space-y-8 text-center">
                                <div className="bg-muted p-6 rounded-2xl border border-border/50">
                                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Onboarding Fee</p>
                                    <h3 className="text-5xl font-black text-primary">₹149</h3>
                                    <p className="text-[10px] text-muted-foreground mt-2">ONE-TIME ACTIVATION FEE • SECURE PAYMENT</p>
                                </div>

                                <ul className="text-left space-y-3 px-2">
                                    <li className="flex items-start gap-2 text-sm text-foreground/80">
                                        <Check className="w-5 h-5 text-green-500 mt-0.5" />
                                        <span>Get unlimited bookings from customers</span>
                                    </li>
                                    <li className="flex items-start gap-2 text-sm text-foreground/80">
                                        <Check className="w-5 h-5 text-green-500 mt-0.5" />
                                        <span>Verified partner badge on profile</span>
                                    </li>
                                </ul>

                                <Button onClick={handlePayment} disabled={isGlobalLoading} className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20">
                                    {isGlobalLoading ? <Loader2 className="animate-spin" /> : <span className="flex items-center gap-2">Pay & Get Started <ArrowRight size={20} /></span>}
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                )}

            </div>
        </div>
    );
}