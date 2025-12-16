//app/admin/partner/list
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { adminService } from "@/services/admin.service";

export default function AdminPartnerListPage() {
  const [partners, setPartners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPartners() {
      try {
        const res: any = await adminService.getAllPartners();
        setPartners(res?.partners ?? []);
      } catch (error) {
        console.error("Failed to load partners:", error);
      } finally {
        setLoading(false);
      }
    }

    loadPartners();
  }, []);

  if (loading) {
    return <div className="p-6">Loading partners...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">All Partners</h1>

      {partners.length === 0 ? (
        <p className="text-gray-500">No partners found.</p>
      ) : (
        <div className="grid gap-4">
          {partners.map((p) => (
            <div
              key={p.id}
              className="border rounded-lg p-4 flex justify-between items-center"
            >
              <div className="space-y-1">
                <p className="font-semibold">{p.user?.name}</p>
                <p className="text-sm text-gray-600">
                  {p.user?.email}
                </p>
                <p className="text-sm">
                  Experience: {p.yearsOfExperience ?? 0} yrs
                </p>

                <span
                  className={`inline-block text-xs px-2 py-1 rounded ${
                    p.isPartnerApproved
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {p.isPartnerApproved ? "Approved" : "Pending"}
                </span>
              </div>

              <Link
                href={`/admin/partner/details/${p.id}`}
                className="text-blue-600 underline text-sm"
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
