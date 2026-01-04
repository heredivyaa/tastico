"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { adminService } from "@/services/admin.service";
import GoToBackButton from "@/components/shared/GoToBackButton";

export default function PendingPartnersPage() {
  const [partners, setPartners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPartners() {
      try {
        const res: any = await adminService.getPendingPartners();
        setPartners(res?.partners ?? res ?? []);
      } catch (error) {
        console.error("Failed to load pending partners:", error);
      } finally {
        setLoading(false);
      }
    }

    loadPartners();
  }, []);

  if (loading) {
    return <div className="p-6">Loading pending partners...</div>;
  }

  return (
    <div className="p-6 space-y-4">
      <GoToBackButton/>
      <h1 className="text-xl font-bold">Pending Partner Approvals</h1>

      {partners.length === 0 ? (
        <p className="text-gray-500">No pending partner approvals.</p>
      ) : (
        partners.map((p) => (
          <div
            key={p.id}
            className="border p-4 rounded-lg space-y-1"
          >
            <p>
              <b>Name:</b> {p.user?.name ?? "N/A"}
            </p>
            <p>
              <b>Email:</b> {p.user?.email ?? "N/A"}
            </p>

            <Link
              href={`/admin/partner/details/${p.id}`}
              className="text-blue-600 underline text-sm"
            >
              View Details →
            </Link>
          </div>
        ))
      )}
    </div>
  );
}
