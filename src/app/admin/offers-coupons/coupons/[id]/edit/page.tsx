"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import GoToBackButton from "@/components/shared/GoToBackButton";
import {
  useCoupon,
  useUpdateCoupon,
} from "@/hooks/admin/offers-coupons/useCoupon";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function EditCouponPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data, isLoading } = useCoupon(id);
  const { mutate, isPending } = useUpdateCoupon(id);

  const [form, setForm] = useState({
    code: "",
    description: "",
    discountType: "PERCENTAGE",
    discountValue: "",
    minAmount: "",
    maxUsagePerUser: "",
    expiryDate: "",
  });

  /* ================= PREFILL ================= */
  useEffect(() => {
    if (!data) return;

    setForm({
      code: data.code || "",
      description: data.description || "",
      discountType: data.discountType || "PERCENTAGE",
      discountValue: String(data.discountValue ?? ""),
      minAmount: data.minAmount ? String(data.minAmount) : "",
      maxUsagePerUser: data.maxUsagePerUser
        ? String(data.maxUsagePerUser)
        : "",
      expiryDate: data.expiryDate
        ? data.expiryDate.slice(0, 10)
        : "",
    });
  }, [data]);

  /* ================= HANDLERS ================= */
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  /* ================= SUBMIT ================= */
  const submit = () => {
    mutate(
      {
        code: form.code.trim(),
        description: form.description || undefined,
        discountType: form.discountType as "PERCENTAGE" | "FLAT",
        discountValue: Number(form.discountValue),
        minAmount: form.minAmount
          ? Number(form.minAmount)
          : undefined,
        maxUsagePerUser: form.maxUsagePerUser
          ? Number(form.maxUsagePerUser)
          : undefined,
        expiryDate: form.expiryDate,
      },
      {
        onSuccess: () => router.push("/admin/offers-coupons"),
      }
    );
  };

  if (isLoading) {
    return (
      <p className="p-6 text-muted-foreground">
        Loading coupon...
      </p>
    );
  }

  /* ================= UI ================= */
  return (
    <div className="min-h-screen flex justify-center px-4 py-8">
      <div className="w-full max-w-3xl bg-card border border-border rounded-2xl overflow-hidden">

        {/* ================= HEADER ================= */}
        <div className="flex items-center gap-4 px-6 py-4 border-b border-border">
          <GoToBackButton />
          <div>
            <h1 className="text-xl font-semibold text-foreground">
              Edit Coupon
            </h1>
            <p className="text-sm text-muted-foreground">
              Update coupon configuration
            </p>
          </div>
        </div>

        {/* ================= FORM ================= */}
        <div className="p-6 space-y-6">

          {/* CODE */}
          <div>
            <label className="text-sm font-medium text-foreground">
              Coupon Code
            </label>
            <Input
              name="code"
              value={form.code}
              onChange={handleChange}
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="text-sm font-medium text-foreground">
              Description
            </label>
            <Textarea
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
            />
          </div>

          {/* DISCOUNT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">
                Discount Type
              </label>
              <select
                name="discountType"
                value={form.discountType}
                onChange={handleChange}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
              >
                <option value="PERCENTAGE">Percentage (%)</option>
                <option value="FLAT">Flat Amount (₹)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">
                Discount Value
              </label>
              <Input
                name="discountValue"
                type="number"
                value={form.discountValue}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* LIMITS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground">
                Minimum Order Amount
              </label>
              <Input
                name="minAmount"
                type="number"
                value={form.minAmount}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">
                Max Usage Per User
              </label>
              <Input
                name="maxUsagePerUser"
                type="number"
                value={form.maxUsagePerUser}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* EXPIRY */}
          <div>
            <label className="text-sm font-medium text-foreground">
              Expiry Date
            </label>
            <Input
              name="expiryDate"
              type="date"
              value={form.expiryDate}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border bg-muted/30">
          <Button
            variant="outline"
            onClick={() => router.back()}
          >
            Cancel
          </Button>

          <Button
            onClick={submit}
            disabled={isPending}
          >
            {isPending ? "Updating..." : "Update Coupon"}
          </Button>
        </div>
      </div>
    </div>
  );
}
