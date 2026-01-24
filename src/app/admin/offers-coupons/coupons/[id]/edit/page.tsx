"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import GoToBackButton from "@/components/shared/GoToBackButton";
import {
  useCoupon,
  useUpdateCoupon,
} from "@/hooks/admin/offers-coupons/useCoupon";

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

  // Prefill form (same fields as create)
  useEffect(() => {
    if (data) {
      setForm({
        code: data.code || "",
        description: data.description || "",
        discountType: data.discountType || "PERCENTAGE",
        discountValue: String(data.discountValue || ""),
        minAmount: data.minAmount ? String(data.minAmount) : "",
        maxUsagePerUser: data.maxUsagePerUser
          ? String(data.maxUsagePerUser)
          : "",
        expiryDate: data.expiryDate?.slice(0, 10) || "",
      });
    }
  }, [data]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {
    mutate(
      {
        code: form.code,
        description: form.description,
        discountType: form.discountType,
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

  if (isLoading) {
    return <p className="p-6 text-gray-500">Loading coupon...</p>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-sm border">
        {/* Header */}
        <div className="px-6 py-4 border-b border-b-red-700 flex items-center gap-4">
          <GoToBackButton />
          <div>
            <h1 className="text-xl font-semibold">Edit Coupon</h1>
            <p className="text-sm text-gray-500">
              Update coupon configuration
            </p>
          </div>
        </div>

        {/* Form (same as create) */}
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-1">
              Coupon Code
            </label>
            <input
              name="code"
              className="w-full rounded-md border border-red-300 px-3 py-2 text-sm
              focus:ring-2 focus:ring-red-500"
              value={form.code}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              className="w-full rounded-md border border-red-300 px-3 py-2 text-sm
              focus:ring-2 focus:ring-red-500"
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Discount Type
              </label>
              <select
                name="discountType"
                className="w-full rounded-md border border-red-300 px-3 py-2 text-sm
                focus:ring-2 focus:ring-red-500"
                value={form.discountType}
                onChange={handleChange}
              >
                <option value="PERCENTAGE">Percentage (%)</option>
                <option value="FLAT">Flat (₹)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Discount Value
              </label>
              <input
                name="discountValue"
                type="number"
                className="w-full rounded-md border border-red-300 px-3 py-2 text-sm
                focus:ring-2 focus:ring-red-500"
                value={form.discountValue}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Minimum Order Amount
              </label>
              <input
                name="minAmount"
                type="number"
                className="w-full rounded-md border border-red-300 px-3 py-2 text-sm"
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
                className="w-full rounded-md border border-red-300 px-3 py-2 text-sm"
                value={form.maxUsagePerUser}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Expiry Date
            </label>
            <input
              name="expiryDate"
              type="date"
              className="w-full rounded-md border border-red-300 px-3 py-2 text-sm"
              value={form.expiryDate}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 flex justify-end gap-3 rounded-2xl">
          <button
            onClick={() => router.back()}
            className="px-4 py-2 text-sm border rounded-md"
          >
            Cancel
          </button>

          <button
            onClick={submit}
            disabled={isPending}
            className="px-6 py-2 text-sm font-medium bg-black text-white rounded-2xl
            disabled:opacity-50"
          >
            {isPending ? "Updating..." : "Update Coupon"}
          </button>
        </div>
      </div>
    </div>
  );
}
