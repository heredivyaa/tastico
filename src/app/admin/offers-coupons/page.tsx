"use client";

import { useCoupons, useToggleCouponStatus } from "@/hooks/admin/offers-coupons/useCoupons";
import { Pen } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminOffersPage() {
  const router = useRouter();

  const { data: coupons = [], isLoading } = useCoupons();
  const { mutate: toggleStatus } = useToggleCouponStatus();

  if (isLoading) {
    return <p className="p-6 text-gray-500">Loading coupons...</p>;
  }

  return (
    <div className="sm:p-6">
      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-white">Offers & Coupons</h1>
        <button
          onClick={() => router.push("/admin/offers-coupons/coupons/create")}
          className="p-2 bg-black text-white rounded-md"
        >
          + Create Coupon
        </button>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block overflow-x-auto rounded-lg border bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Code</th>
              <th className="p-3">Discount</th>
              <th className="p-3">Min Amount</th>
              <th className="p-3">Category</th>
              <th className="p-3">City</th>
              <th className="p-3">ExpiryDate</th>
              <th className="p-3 text-center">Status</th>
            </tr>
          </thead>

          <tbody>
            {coupons.map((coupon: any) => (
              <tr key={coupon.id} className="border-t">
                <td className="p-3 font-medium">{coupon.code}</td>

                <td className="p-3">
                  {coupon.discountType === "PERCENTAGE"
                    ? `${coupon.discountValue}%`
                    : `₹${coupon.discountValue}`}
                </td>

                <td className="p-3">
                  {coupon.minAmount ? `₹${coupon.minAmount}` : "-"}
                </td>

                <td className="p-3">{coupon.serviceCategory || "All"}</td>

                <td className="p-3">{coupon.city?.name || "All"}</td>

                <td className="p-3">
                  {new Date(coupon.expiryDate).toLocaleDateString()}
                </td>

                <td className="flex items-center justify-center p-3 text-center">
                  <button
                    onClick={() =>
                      toggleStatus({
                        id: coupon.id,
                        active: coupon.active,
                      })
                    }
                    className={`px-3 py-1 rounded-full text-xs font-medium ${coupon.active
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                      }`}
                  >
                    {coupon.active ? "Active" : "Inactive"}
                  </button>
                  <p>
                    <Link href={`/admin/offers-coupons/coupons/${coupon.id}/edit`}>
                      <Pen className="w-4 h-4 ml-2" />
                    </Link>
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {coupons.length === 0 && (
          <p className="p-6 text-center text-gray-500">No coupons found</p>
        )}
      </div>

      {/* ================= MOBILE VIEW ================= */}
      <div className="md:hidden space-y-4">
        {coupons.map((coupon: any) => (
          <div key={coupon.id} className="bg-white rounded-lg border p-4">
            <div className="flex justify-between">
              <h2 className="font-semibold text-sm">{coupon.code}</h2>
              <button
                onClick={() =>
                  toggleStatus({ id: coupon.id, active: coupon.active })
                }
                className={`px-2 py-1 rounded-full text-xs ${coupon.active
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                  }`}
              >
                {coupon.active ? "Active" : "Inactive"}
              </button>
            </div>

            <p className="text-sm">Discount: {coupon.discountType === "PERCENTAGE"
              ? `${coupon.discountValue}%`
              : `₹${coupon.discountValue}`}</p>
            <p className="text-sm">
              Min Amount: {coupon.minAmount ? `₹${coupon.minAmount}` : "-"}
            </p>
            <p className="text-sm">
              ExpiryDate: {new Date(coupon.expiryDate).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
