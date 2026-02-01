"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import GoToBackButton from "@/components/shared/GoToBackButton";

type BankForm = {
    bankAccountNumber: string;
    ifscCode: string;
    upiId: string;
    panNumber: string;
};

export default function BankDetailsPage() {
    const [form, setForm] = useState<BankForm>({
        bankAccountNumber: "",
        ifscCode: "",
        upiId: "",
        panNumber: "",
    });

    /* ---------------- GET BANK DETAILS ---------------- */
    const {
        data,
        isLoading,
        isError,
        refetch,
    } = useQuery({
        queryKey: ["partner-bank-details"],
        queryFn: async () => {
            const res = await api.get(
                "/partner/profile/update/bank-details"
            );
            return res.data as BankForm;
        },
    });

    /* ---------------- SYNC FORM ---------------- */
    useEffect(() => {
        if (data) setForm(data);
    }, [data]);

    /* ---------------- UPDATE BANK DETAILS ---------------- */
    const { mutate, isPending } = useMutation({
        mutationFn: async (payload: BankForm) => {
            await api.patch(
                "/partner/profile/update/bank-details",
                payload
            );
        },
        onSuccess: () => {
            alert("Bank details updated successfully");
            refetch();
        },
        onError: () => {
            alert("Failed to update bank details");
        },
    });

    /* ---------------- STATES ---------------- */
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-muted-foreground">
                    Loading bank details...
                </p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-red-500">
                    Failed to load bank details
                </p>
            </div>
        );
    }

    /* ---------------- UI ---------------- */
    return (
        <div className="min-h-screen max-w-xl mx-auto p-6 space-y-6">
            <GoToBackButton/>
            <h1 className="text-2xl font-bold">
                Update Bank Details
            </h1>

            <div className="space-y-5">
                <div className="card">
                    {/* UPI ID */}
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-muted-foreground">
                            UPI ID (You payment Reciving Account)
                        </label>
                        <input
                            className="w-full border p-2 rounded"
                            placeholder="example@upi"
                            value={form.upiId}
                            onChange={(e) =>
                                setForm({ ...form, upiId: e.target.value })
                            }
                        />
                    </div>
                </div>


                <div className="card">
                    {/* Bank Account Number */}
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-muted-foreground">
                            Bank Account Number
                        </label>
                        <input
                            className="w-full border p-2 rounded"
                            placeholder="Enter bank account number"
                            value={form.bankAccountNumber}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    bankAccountNumber: e.target.value,
                                })
                            }
                        />
                    </div>

                    {/* IFSC Code */}
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-muted-foreground">
                            IFSC Code
                        </label>
                        <input
                            className="w-full border p-2 rounded"
                            placeholder="Enter IFSC code"
                            value={form.ifscCode}
                            onChange={(e) =>
                                setForm({ ...form, ifscCode: e.target.value })
                            }
                        />
                    </div>
                </div>



                <div className="card">
                    {/* PAN Number */}
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-muted-foreground">
                            PAN Number
                        </label>
                        <input
                            className="w-full border p-2 rounded"
                            placeholder="ABCDE1234F"
                            value={form.panNumber}
                            onChange={(e) =>
                                setForm({ ...form, panNumber: e.target.value })
                            }
                        />
                    </div>
                </div>
            </div>

            <Button onClick={() => mutate(form)} disabled={isPending}>
                {isPending ? "Saving..." : "Save Bank Details"}
            </Button>
        </div>
    );
}
