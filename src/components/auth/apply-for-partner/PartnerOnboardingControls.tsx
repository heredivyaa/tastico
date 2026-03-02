"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";

type Props = {
    step: number;
    prevStep: () => void;
    nextStep: () => void;
    loading: boolean;
};

export default function PartnerOnboardingControls({ step, prevStep, nextStep, loading }: Props) {
    return (
        <div className="flex items-center justify-between pt-8 border-t">
            {step > 1 ? (
                <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    className="gap-2 rounded-xl"
                >
                    <ArrowLeft size={18} /> Back
                </Button>
            ) : (
                <Link
                    href="/auth/login"
                    className="text-sm text-muted-foreground hover:text-primary transition font-medium"
                >
                    Already have an account? Login
                </Link>
            )}

            {step < 4 ? (
                <Button
                    type="button"
                    onClick={nextStep}
                    className="gap-2 px-8 rounded-xl shadow-lg shadow-primary/20"
                >
                    Continue <ArrowRight size={18} />
                </Button>
            ) : (
                <Button
                    type="submit"
                    disabled={loading}
                    className="gap-2 px-10 min-w-[160px] rounded-xl shadow-lg shadow-primary/20"
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin" size={18} /> Submitting...
                        </>
                    ) : (
                        "Complete Registration"
                    )}
                </Button>
            )}
        </div>
    );
}
