"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import { useCuisineList } from "@/hooks/admin/menu/useCuisineList";
import GoToBackButton from "@/components/shared/GoToBackButton";

export default function CuisineListPage() {
  const {
    data: cuisines = [],
    isLoading,
    isError,
  } = useCuisineList();

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-20">
        <Spinner size={40} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError) {
    return (
      <p className="text-center mt-10 text-error-500">
        Failed to load cuisines
      </p>
    );
  }

  return (
    <div className="p-4 max-w-5xl mx-auto space-y-4">
      <GoToBackButton />

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">
          Cuisines
        </h2>

        <Link href="/admin/menu/cuisine/add">
          <Button>
            + Add Cuisine
          </Button>
        </Link>
      </div>

      {/* ================= TABLE ================= */}
      <div className="border border-border rounded-xl overflow-hidden bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 text-left font-medium text-muted-foreground">
                Image
              </th>
              <th className="p-3 text-left font-medium text-muted-foreground">
                Name
              </th>
              <th className="p-3 text-left font-medium text-muted-foreground">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {cuisines.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="p-6 text-center text-muted-foreground"
                >
                  No cuisines found
                </td>
              </tr>
            ) : (
              cuisines.map((cu: any) => (
                <tr
                  key={cu.id}
                  className="border-t border-border hover:bg-muted/50 transition"
                >
                  <td className="p-3">
                    {cu.image?.url ? (
                      <img
                        src={cu.image.url}
                        alt={cu.name}
                        className="w-20 h-12 object-cover rounded-md border border-border"
                      />
                    ) : (
                      <span className="text-muted-foreground">
                        No Image
                      </span>
                    )}
                  </td>

                  <td className="p-3 font-medium text-foreground">
                    {cu.name}
                  </td>

                  <td className="p-3">
                    <Link
                      href={`/admin/menu/cuisine/update/${cu.id}`}
                    >
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
