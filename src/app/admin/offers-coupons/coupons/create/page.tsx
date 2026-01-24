"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { toast } from "react-toastify";
import { useCreateCoupon } from "@/hooks/admin/offers-coupons/useCreateCoupon";

export default function CreateCouponPage() {
  const router = useRouter();
  const { mutate, isPending } = useCreateCoupon();

  const [form, setForm] = useState({
    code: "",
    description: "",
    discountType: "PERCENTAGE",
    discountValue: "",
    minAmount: "",
    maxUsagePerUser: "",
    expiryDate: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {
    if (!form.code || !form.discountValue || !form.expiryDate) {
      toast.error("Please fill all required fields");
      return;
    }

    mutate(
      {
        code: form.code,
        description: form.description,
        discountType: form.discountType as "PERCENTAGE" | "FLAT",
        discountValue: Number(form.discountValue),
        minAmount: form.minAmount ? Number(form.minAmount) : null,
        maxUsagePerUser: form.maxUsagePerUser
          ? Number(form.maxUsagePerUser)
          : null,
        expiryDate: form.expiryDate,
      },
      {
        onSuccess: () => router.push("/admin/offers-coupons"),
      }
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-sm border">
        {/* Header */}
        <div className="px-6 py-4 border-b border-b-red-700 flex items-center gap-4">
          <GoToBackButton />
          <div>
            <h1 className="text-xl font-semibold">Create Coupon</h1>
            <p className="text-sm text-gray-500">
              Configure discount rules for users
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 space-y-6">
          {/* Coupon Code */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Coupon Code <span className="text-red-500">*</span>
            </label>
            <input
              name="code"
              placeholder="COOK10"
              className="w-full rounded-md border border-red-800 px-3 py-2 text-sm"
              value={form.code}
              onChange={handleChange}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              name="description"
              placeholder="Short description for internal use"
              className="w-full rounded-md border border-red-800 px-3 py-2 text-sm"
              rows={3}
              value={form.description}
              onChange={handleChange}
            />
          </div>

          {/* Discount Type & Value */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Discount Type
              </label>
              <select
                name="discountType"
                className="w-full rounded-md border border-red-800 px-3 py-2 text-sm"
                value={form.discountType}
                onChange={handleChange}
              >
                <option value="PERCENTAGE">Percentage (%)</option>
                <option value="FLAT">Flat Amount (₹)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Discount Value <span className="text-red-500">*</span>
              </label>
              <input
                name="discountValue"
                type="number"
                placeholder="10"
                className="w-full rounded-md border border-red-800 px-3 py-2 text-sm"
                value={form.discountValue}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Limits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Minimum Order Amount
              </label>
              <input
                name="minAmount"
                type="number"
                placeholder="₹500"
                className="w-full rounded-md border border-red-800 px-3 py-2 text-sm"
                value={form.minAmount}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Max Usage Per User
              </label>
              <input
                name="maxUsagePerUser"
                type="number"
                placeholder="1"
                className="w-full rounded-md border border-red-800 px-3 py-2 text-sm"
                value={form.maxUsagePerUser}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Expiry */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Expiry Date <span className="text-red-500">*</span>
            </label>
            <input
              name="expiryDate"
              type="date"
              className="w-full rounded-md border border-red-800 px-3 py-2 text-sm"
              value={form.expiryDate}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t flex justify-end gap-3 bg-gray-50 rounded-2xl">
          <button
            onClick={() => router.back()}
            className="px-4 py-2 text-sm rounded-md border"
          >
            Cancel
          </button>

          <button
            onClick={submit}
            disabled={isPending}
            className="px-6 py-2 text-sm font-medium bg-black text-white rounded-2xl disabled:opacity-60"
          >
            {isPending ? "Creating..." : "Create Coupon"}
          </button>
        </div>
      </div>
    </div>
  );
}
