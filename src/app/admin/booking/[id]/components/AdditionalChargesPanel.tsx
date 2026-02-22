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
        if (!label.trim() || isNaN(parsedAmount) || parsedAmount <= 0) return;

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

    return (
        <div className="bg-card border border-border rounded-xl p-5 space-y-4 shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-2">
                <PlusCircle className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-semibold">Additional Charges</h2>
            </div>

            {/* Existing charge (if any) */}
            {existingAmount > 0 && (
                <div className="flex justify-between items-center bg-muted rounded-lg px-4 py-2 text-sm">
                    <span className="text-muted-foreground">
                        Current:{" "}
                        <span className="font-medium text-foreground">
                            {existingLabel}
                        </span>
                    </span>
                    <span className="font-bold text-primary">₹{existingAmount}</span>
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
