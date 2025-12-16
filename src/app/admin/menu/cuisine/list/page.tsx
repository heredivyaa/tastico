"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cuisineService } from "@/services/cuisine.service";
import { Button } from "@/components/ui/button";

export default function CuisineListPage() {
  const [cuisines, setCuisines] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await cuisineService.list();
      setCuisines(res.data.cuisines);
    }
    load();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Cuisines</h2>
      <div className="mb-4 flex justify-end">
        <Link
          href="/admin/menu/cuisine/add"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Cuisine
        </Link>
      </div>

      <table className="w-full border bg-orange-200">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {cuisines.map((cu: any) => (
            <tr key={cu.id}>
              <td className="p-2 border border-black">
                {cu.image?.url ? (
                  <img src={cu.image.url} className="w-16 h-10 object-cover rounded" />
                ) : (
                  "No Image"
                )}
              </td>

              <td className="p-2 border border-black">{cu.name}</td>

              <td className="p-2 border border-black">
                <Link
                  href={`/admin/menu/cuisine/update/${cu.id}`}
                  className="text-blue-600 underline"
                >
                  <Button> Edit</Button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>    
      </table>
    </div>
  );
}
