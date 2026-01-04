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
        Failed to load cuisines
      </p>
    );
  }

  return (
    <div >
      <GoToBackButton/>
      <h2 className="text-xl font-semibold mb-4 text-white">
        Cuisines
      </h2>

      <div className="mb-4 flex justify-end">
        <Link
          href="/admin/menu/cuisine/add"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Cuisine
        </Link>
      </div>

      <table className="w-full border rounded-md bg-white">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {cuisines.length === 0 ? (
            <tr>
              <td
                colSpan={3}
                className="p-4 text-center text-gray-500"
              >
                No cuisines found
              </td>
            </tr>
          ) : (
            cuisines.map((cu: any) => (
              <tr key={cu.id}>
                <td className="p-2 border border-black">
                  {cu.image?.url ? (
                    <img
                      src={cu.image.url}
                      alt={cu.name}
                      className="w-16 h-10 object-cover rounded"
                    />
                  ) : (
                    <span className="text-gray-500">
                      No Image
                    </span>
                  )}
                </td>

                <td className="p-2 border border-black">
                  {cu.name}
                </td>

                <td className="p-2 border border-black">
                  <Link href={`/admin/menu/cuisine/update/${cu.id}`}>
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
