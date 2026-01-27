"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pen } from "lucide-react";

import {
  useCoupons,
  useToggleCouponStatus,
} from "@/hooks/admin/offers-coupons/useCoupons";

import { Button } from "@/components/ui/button";

export default function AdminOffersPage() {
  const router = useRouter();

  const { data: coupons = [], isLoading } = useCoupons();
  const { mutate: toggleStatus } = useToggleCouponStatus();

  if (isLoading) {
    return (
      <div className="p-6 text-muted-foreground">
        Loading coupons…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-foreground">
          Offers & Coupons
        </h1>

        <Button
          onClick={() =>
            router.push("/admin/offers-coupons/coupons/create")
          }
        >
          + Create Coupon
        </Button>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-card border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 text-left text-muted-foreground">
                Code
              </th>
              <th className="p-3 text-left text-muted-foreground">
                Discount
              </th>
              <th className="p-3 text-left text-muted-foreground">
                Min Amount
              </th>
              <th className="p-3 text-left text-muted-foreground">
                Category
              </th>
              <th className="p-3 text-left text-muted-foreground">
                City
              </th>
              <th className="p-3 text-left text-muted-foreground">
                Expiry
              </th>
              <th className="p-3 text-center text-muted-foreground">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {coupons.map((coupon: any) => (
              <tr
                key={coupon.id}
                className="border-t border-border hover:bg-muted/50 transition"
              >
                <td className="p-3 font-medium">
                  {coupon.code}
                </td>

                <td className="p-3">
                  {coupon.discountType === "PERCENTAGE"
                    ? `${coupon.discountValue}%`
                    : `₹${coupon.discountValue}`}
                </td>

                <td className="p-3">
                  {coupon.minAmount
                    ? `₹${coupon.minAmount}`
                    : "—"}
                </td>

                <td className="p-3">
                  {coupon.serviceCategory || "All"}
                </td>

                <td className="p-3">
                  {coupon.city?.name || "All"}
                </td>

                <td className="p-3">
                  {new Date(
                    coupon.expiryDate
                  ).toLocaleDateString()}
                </td>

                <td className="p-3 flex items-center justify-center gap-2">
                  {/* STATUS TOGGLE */}
                  <button
                    onClick={() =>
                      toggleStatus({
                        id: coupon.id,
                        active: coupon.active,
                      })
                    }
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                      coupon.active
                        ? "bg-success-500/15 text-success-500"
                        : "bg-error-500/15 text-error-500"
                    }`}
                  >
                    {coupon.active ? "Active" : "Inactive"}
                  </button>

                  {/* EDIT */}
                  <Link
                    href={`/admin/offers-coupons/coupons/${coupon.id}/edit`}
                    className="text-primary hover:opacity-80"
                  >
                    <Pen className="w-4 h-4" />
                  </Link>
                </td>
              </tr>
            ))}

            {coupons.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="p-6 text-center text-muted-foreground"
                >
                  No coupons found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-4">
        {coupons.length === 0 && (
          <p className="text-center text-muted-foreground">
            No coupons found
          </p>
        )}

        {coupons.map((coupon: any) => (
          <div
            key={coupon.id}
            className="bg-card border border-border rounded-xl p-4 space-y-2"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-sm">
                {coupon.code}
              </h2>

              <button
                onClick={() =>
                  toggleStatus({
                    id: coupon.id,
                    active: coupon.active,
                  })
                }
                className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  coupon.active
                    ? "bg-success-500/15 text-success-500"
                    : "bg-error-500/15 text-error-500"
                }`}
              >
                {coupon.active ? "Active" : "Inactive"}
              </button>
            </div>

            <p className="text-sm">
              Discount:{" "}
              {coupon.discountType === "PERCENTAGE"
                ? `${coupon.discountValue}%`
                : `₹${coupon.discountValue}`}
            </p>

            <p className="text-sm">
              Min Amount:{" "}
              {coupon.minAmount
                ? `₹${coupon.minAmount}`
                : "—"}
            </p>

            <p className="text-sm">
              Expiry:{" "}
              {new Date(
                coupon.expiryDate
              ).toLocaleDateString()}
            </p>

            <Link
              href={`/admin/offers-coupons/coupons/${coupon.id}/edit`}
              className="inline-flex items-center gap-1 text-primary text-sm font-medium"
            >
              <Pen className="w-4 h-4" />
              Edit
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
