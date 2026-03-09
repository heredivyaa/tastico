"use client";

import React, { useState } from "react";
import { useAddAdditionalCharge } from "@/hooks/admin/booking";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

interface Props {
    booking: any;
}

const NON_CHARGEABLE_STATUSES = ["PAYMENT_PENDING", "PAYMENT_FAILED", "CANCELLED"];

export default function AdditionalChargesPanel({ booking }: Props) {
    const [label, setLabel] = useState("");
    const [amount, setAmount] = useState<string>("");

    const { mutate, isPending } = useAddAdditionalCharge(booking.id);

    // Don't show panel for failed / cancelled / pending-payment bookings
    if (NON_CHARGEABLE_STATUSES.includes(booking.status)) return null;

    const existingLabel = booking.billBreakdown?.additionalChargeLabel;
    const existingAmount = booking.billBreakdown?.additionalChargeAmount ?? 0;

    const handleSubmit = () => {
        const parsedAmount = parseFloat(amount);
        if (!label.trim() || isNaN(parsedAmount) || parsedAmount < 0) return;

        mutate(
            { label: label.trim(), amount: parsedAmount },
            {
                onSuccess: () => {
                    setLabel("");
                    setAmount("");
                },
            }
        );
    };

    const handleRemove = () => {
        if (!window.confirm("Are you sure you want to remove this additional charge?")) return;
        mutate(
            { label: "Removed", amount: 0 },
            {
                onSuccess: () => {
                    setLabel("");
                    setAmount("");
                }
            }
        );
    };

    return (
        <div className="bg-card border border-border rounded-xl p-5 space-y-4 shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-2">
                <PlusCircle className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Additional Charges</h2>
            </div>

            {/* Existing charge (if any) */}
            {existingAmount > 0 && (
                <div className="flex justify-between items-center bg-primary/5 border border-primary/20 rounded-lg px-4 py-3 text-sm">
                    <div className="flex flex-col">
                        <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">
                            Current Additional Charge
                        </span>
                        <span className="font-semibold text-foreground">
                            {existingLabel || "Extra Charge"}
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="font-black text-primary text-lg">₹{existingAmount}</span>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemove()}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8"
                        >
                            Remove
                        </Button>
                    </div>
                </div>
            )}

            {/* Form */}
            <div className="flex flex-col sm:flex-row gap-3">
                <input
                    type="text"
                    placeholder="Charge label (e.g. Extra Cleaning)"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    className="flex-1 border border-border rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <input
                    type="number"
                    placeholder="Amount (₹)"
                    value={amount}
                    min={1}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full sm:w-36 border border-border rounded-md px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <Button
                    onClick={handleSubmit}
                    disabled={isPending || !label.trim() || !amount}
                    className="sm:w-auto"
                >
                    {isPending ? "Adding..." : existingAmount > 0 ? "Update Charge" : "Add Charge"}
                </Button>
            </div>

            <p className="text-xs text-muted-foreground">
                * This charge will be added to the booking total. Existing additional charge will be replaced.
            </p>
        </div>
    );
}
