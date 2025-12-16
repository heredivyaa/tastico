"use client";

import { useEffect, useState } from "react";
import { cityService } from "@/services/city.service";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CityListPage() {
  const [cities, setCities] = useState([]);

  useEffect(() => {
  async function loadCities() {
    const res = await cityService.list();
    setCities(res.data.cities); // OK
  }
  loadCities();
}, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Cities</h2>
      <div className="mb-4 flex justify-end">
        <Link
          href="/admin/city/add"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Cities
        </Link>
      </div>

      <table className="w-full border bg-pink-200">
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
          {cities.map((city: any) => (
            <tr key={city.id}>
              <td className="p-2 border">{city.name}</td>
              <td className="p-2 border">{city.state}</td>
              <td className="p-2 border">{city.district}</td>

              <td className="p-2 border">
                {city.image?.url ? (
                  <img src={city.image.url} className="w-24 h-16 object-cover rounded" />
                ) : (
                  "No Image"
                )}
              </td>

              <td className="p-2 border">
                <Link
                  className="text-blue-600 underline"
                  href={`/admin/city/update/${city.id}`}
                >
                  <Button>
                    Edit
                  </Button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
