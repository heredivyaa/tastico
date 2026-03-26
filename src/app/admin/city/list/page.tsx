"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useCityList } from "@/hooks/admin/city/useCityList";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cityService } from "@/services/city.service";
import { toast } from "react-toastify";

export default function CityListPage() {
  const {
    data: cities = [],
    isLoading,
    isError,
  } = useCityList();

  const queryClient = useQueryClient();

  const deleteCityMutation = useMutation({
    mutationFn: (id: string) => cityService.remove(id),
    onSuccess: () => {
      toast.success("City deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-cities"] });
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to delete city");
    },
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this city?")) {
      deleteCityMutation.mutate(id);
    }
  };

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
        Failed to load cities
      </p>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg sm:text-xl font-semibold text-foreground">
          Cities
        </h2>

        <Link href="/admin/city/add">
          <Button size="sm">
            + Add City
          </Button>
        </Link>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-card border border-border rounded-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 text-left text-muted-foreground">
                City
              </th>
              <th className="p-3 text-left text-muted-foreground">
                State
              </th>
              <th className="p-3 text-left text-muted-foreground">
                District
              </th>
              <th className="p-3 text-center text-muted-foreground">
                Image
              </th>
              <th className="p-3 text-center text-muted-foreground">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {cities.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="p-6 text-center text-muted-foreground"
                >
                  No cities found
                </td>
              </tr>
            ) : (
              cities.map((city: any) => (
                <tr
                  key={city.id}
                  className="border-t border-border hover:bg-muted/50 transition"
                >
                  <td className="p-3 font-medium text-foreground">
                    {city.name}
                  </td>
                  <td className="p-3">
                    {city.state}
                  </td>
                  <td className="p-3">
                    {city.district}
                  </td>

                  <td className="p-3 text-center">
                    {city.image?.url ? (
                      <img
                        src={city.image.url}
                        alt={city.name}
                        className="w-24 h-16 object-cover rounded-md mx-auto"
                      />
                    ) : (
                      <span className="text-muted-foreground text-sm">
                        No Image
                      </span>
                    )}
                  </td>

                  <td className="p-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Link href={`/admin/city/update/${city.id}`}>
                        <Button size="sm" variant="outline">
                          Edit
                        </Button>
                      </Link>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => handleDelete(city.id)}
                        disabled={deleteCityMutation.isPending}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-4">
        {cities.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No cities found
          </p>
        ) : (
          cities.map((city: any) => (
            <div
              key={city.id}
              className="bg-card border border-border rounded-xl p-4 space-y-3"
            >
              <div className="flex justify-between items-start gap-3">
                <div>
                  <p className="font-semibold text-foreground">
                    {city.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {city.district}, {city.state}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Link href={`/admin/city/update/${city.id}`}>
                    <Button size="sm" variant="outline">
                      Edit
                    </Button>
                  </Link>
                  <Button 
                    size="sm" 
                    variant="destructive"
                    onClick={() => handleDelete(city.id)}
                    disabled={deleteCityMutation.isPending}
                  >
                    Delete
                  </Button>
                </div>
              </div>

              {city.image?.url ? (
                <img
                  src={city.image.url}
                  alt={city.name}
                  className="w-full h-40 object-cover rounded-lg"
                />
              ) : (
                <div className="h-40 flex items-center justify-center bg-muted rounded-lg text-muted-foreground text-sm">
                  No Image
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
