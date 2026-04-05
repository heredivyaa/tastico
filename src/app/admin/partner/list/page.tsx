"use client";

import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { useAdminPartners } from "@/hooks/admin/partner/useAdminPartners";

export default function AdminPartnerListPage() {
  const router = useRouter();
  const {
    data: partners = [],
    isLoading,
    isError,
  } = useAdminPartners();

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Spinner size={40} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError) {
    return (
      <p className="text-error-500">
        Failed to load partners.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">All Partners</h1>

      {/* EMPTY */}
      {partners.length === 0 ? (
        <p className="text-muted-foreground">
          No partners found.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p: any) => {
            const isActive = p.isPartnerApproved;

            return (
              <div
                key={p.id}
                onClick={() =>
                  router.push(`/admin/partner/details/${p.id}`)
                }
                className={`border rounded-xl p-4 flex flex-col justify-between cursor-pointer transition
                  ${
                    isActive
                      ? "bg-green-800 border-success-500/30 hover:bg-success-500/15"
                      : "bg-card border-border hover:bg-muted"
                  }
                `}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-base truncate">
                      {p.user?.name ?? "Unnamed Partner"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      ID: {p.id.slice(-5).toUpperCase()}
                    </p>
                  </div>

                  <p className="text-sm text-muted-foreground break-all">
                    {p.user?.email}
                  </p>

                  <p className="text-sm">
                    <span className="text-muted-foreground">
                      Experience:
                    </span>{" "}
                    <span className="font-medium">
                      {p.yearsOfExperience ?? 0} yrs
                    </span>
                  </p>

                  {/* Approval Badge */}
                  <p>
                    Partner Reg:{" "}
                    <span
                      className={`inline-block mt-2 text-xs px-2 py-1 rounded font-medium ${
                        isActive
                          ? "bg-success-500/20 text-success-500"
                          : "bg-warning-500/15 text-warning-500"
                      }`}
                    >
                      {isActive ? "Approved" : "Pending"}
                    </span>
                  </p>

                  {/* Status */}
                  <p className="mt-2 text-sm font-medium">
                    Status:{" "}
                    <span
                      className={
                        isActive
                          ? "text-success-500"
                          : "text-error-500"
                      }
                    >
                      {isActive ? "Active" : "Not Active"}
                    </span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
