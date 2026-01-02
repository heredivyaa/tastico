"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import { useCategoryList } from "@/hooks/admin/menu/useCategoryList";

export default function CategoryListPage() {
  const {
    data: categories = [],
    isLoading,
    isError,
  } = useCategoryList();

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
        Failed to load categories
      </p>
    );
  }

  return (
    <div className="p-6 sm:mx-20">
      <h2 className="text-2xl font-semibold mb-4 text-white">
        Categories
      </h2>

      <div className="mb-4 flex justify-end">
        <Link
          href="/admin/menu/category/add"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Category
        </Link>
      </div>

      <table className="w-full border border-gray-900 bg-amber-100">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td colSpan={3} className="p-4 text-center text-gray-500">
                No categories found
              </td>
            </tr>
          ) : (
            categories.map((cat: any) => (
              <tr key={cat.id} className="border border-black">
                <td className="p-2 border border-black">
                  {cat.image?.url ? (
                    <img
                      src={cat.image.url}
                      alt={cat.name}
                      className="w-16 h-10 object-cover rounded"
                    />
                  ) : (
                    <span className="text-gray-500">
                      No Image
                    </span>
                  )}
                </td>

                <td className="p-2 border border-black">
                  {cat.name}
                </td>

                <td className="p-2 border border-black">
                  <Link href={`/admin/menu/category/update/${cat.id}`}>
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
