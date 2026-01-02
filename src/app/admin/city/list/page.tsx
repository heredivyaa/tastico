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

  // ---------------- LOADING ----------------
  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-20">
        <Spinner size={40} />
      </div>
    );
  }

  // ---------------- ERROR ----------------
  if (isError) {
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load cities
      </p>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        Cities
      </h2>

      <div className="mb-4 flex justify-end">
        <Link
          href="/admin/city/add"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add City
        </Link>
      </div>

      <table className="w-full border bg-yellow-50">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">City</th>
            <th className="p-2 border">State</th>
            <th className="p-2 border">District</th>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Action</th>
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
              <tr key={city.id}>
                <td className="p-2 border">
                  {city.name}
                </td>
                <td className="p-2 border">
                  {city.state}
                </td>
                <td className="p-2 border">
                  {city.district}
                </td>

                <td className="p-2 border">
                  {city.image?.url ? (
                    <img
                      src={city.image.url}
                      alt={city.name}
                      className="w-24 h-16 object-cover rounded"
                    />
                  ) : (
                    <span className="text-gray-500">
                      No Image
                    </span>
                  )}
                </td>

                <td className="p-2 border">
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
  );
}
