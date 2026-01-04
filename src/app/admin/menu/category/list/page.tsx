"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useCategoryList } from "@/hooks/admin/menu/useCategoryList";
import GoToBackButton from "@/components/shared/GoToBackButton";

export default function CategoryListPage() {
  const {
    data: categories = [],
    isLoading,
    isError,
  } = useCategoryList();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-20">
        <Spinner size={40} />
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load categories
      </p>
    );
  }

  return (
    <div className="sm:px-20 space-y-4">
      <GoToBackButton />

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-semibold text-white">
          Categories
        </h2>

        <Link
          href="/admin/menu/category/add"
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
        >
          + Add Category
        </Link>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border text-center">Image</th>
              <th className="p-2 border text-left">Name</th>
              <th className="p-2 border text-center">Action</th>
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
                <tr key={cat.id} className="hover:bg-gray-50">
                  <td className="p-2 border text-center">
                    {cat.image?.url ? (
                      <img
                        src={cat.image.url}
                        alt={cat.name}
                        className="w-16 h-10 object-cover rounded mx-auto"
                      />
                    ) : (
                      <span className="text-gray-500">No Image</span>
                    )}
                  </td>

                  <td className="p-2 border">
                    {cat.name}
                  </td>

                  <td className="p-2 border text-center">
                    <Link href={`/admin/menu/category/update/${cat.id}`}>
                      <Button size="sm">Edit</Button>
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
