"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useCityList } from "@/hooks/admin/city/useCityList";

export default function CityListPage() {
  const {
    data: cities = [],
    isLoading,
    isError,
  } = useCityList();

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
      <p className="text-center mt-10 text-red-500">
        Failed to load cities
      </p>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg sm:text-xl font-semibold">
          Cities
        </h2>

        <Link
          href="/admin/city/add"
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm text-center"
        >
          + Add City
        </Link>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border text-left">City</th>
              <th className="p-2 border text-left">State</th>
              <th className="p-2 border text-left">District</th>
              <th className="p-2 border text-center">Image</th>
              <th className="p-2 border text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {cities.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="p-4 text-center text-gray-500"
                >
                  No cities found
                </td>
              </tr>
            ) : (
              cities.map((city: any) => (
                <tr key={city.id} className="hover:bg-gray-50">
                  <td className="p-2 border">
                    {city.name}
                  </td>
                  <td className="p-2 border">
                    {city.state}
                  </td>
                  <td className="p-2 border">
                    {city.district}
                  </td>

                  <td className="p-2 border text-center">
                    {city.image?.url ? (
                      <img
                        src={city.image.url}
                        alt={city.name}
                        className="w-24 h-16 object-cover rounded mx-auto"
                      />
                    ) : (
                      <span className="text-gray-500">
                        No Image
                      </span>
                    )}
                  </td>

                  <td className="p-2 border text-center">
                    <Link
                      href={`/admin/city/update/${city.id}`}
                    >
                      <Button size="sm">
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

      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-4">
        {cities.length === 0 ? (
          <p className="text-center text-gray-500">
            No cities found
          </p>
        ) : (
          cities.map((city: any) => (
            <div
              key={city.id}
              className="bg-white rounded-lg shadow p-4 space-y-3"
            >
              <div className="flex justify-between items-start gap-3">
                <div>
                  <p className="font-semibold text-base">
                    {city.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {city.district}, {city.state}
                  </p>
                </div>

                <Link
                  href={`/admin/city/update/${city.id}`}
                >
                  <Button size="sm">
                    Edit
                  </Button>
                </Link>
              </div>

              {city.image?.url ? (
                <img
                  src={city.image.url}
                  alt={city.name}
                  className="w-full h-40 object-cover rounded"
                />
              ) : (
                <div className="h-40 flex items-center justify-center bg-gray-100 rounded text-gray-400 text-sm">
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
