"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { adminService } from "@/services/admin.service";
import { Spinner } from "@/components/ui/spinner";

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

  /* ---------------- LOADING ---------------- */
  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Spinner size={40} />
      </div>
    );
  }

  return (
    <div className=" space-y-4">
      <h1 className="text-2xl sm:text-2xl font-bold text-white">
        All Partners
      </h1>

      {/* EMPTY */}
      {partners.length === 0 ? (
        <p className="text-gray-500">
          No partners found.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => (
            <div
              key={p.id}
              className="bg-white border rounded-xl p-4 flex flex-col justify-between hover:shadow transition"
            >
              {/* TOP */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-base">
                    {p.user?.name ?? "Unnamed Partner"}
                  </p>
                  <p className="text-blue-300">
                    ID:{`${p.id.slice(0,8)}`}
                  </p>
                </div>

                <p className="text-sm text-gray-600 break-all">
                  {p.user?.email}
                </p>

                <p className="text-sm text-gray-700">
                  Experience:{" "}
                  <span className="font-medium">
                    {p.yearsOfExperience ?? 0} yrs
                  </span>
                </p>

                <span
                  className={`inline-block w-fit mt-2 text-xs px-2 py-1 rounded ${p.isPartnerApproved
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                    }`}
                >
                  {p.isPartnerApproved ? "Approved" : "Pending"}
                </span>
                <p className="mt-2 font-semibold">
                  Status:{" "}
                  <span
                    className={
                      p.isPartnerApproved ? "text-green-600" : "text-red-600"
                    }
                  >
                    {p.isPartnerApproved ? "Active" : "Not Active"}
                  </span>
                </p>
              </div>

              {/* ACTION */}
              <Link
                href={`/admin/partner/details/${p.id}`}
                className="mt-4 inline-block text-center text-sm font-medium text-blue-600 hover:underline"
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
