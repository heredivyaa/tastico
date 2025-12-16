"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { categoryService } from "@/services/category.service";
import { Button } from "@/components/ui/button";

export default function CategoryListPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await categoryService.list();
      setCategories(res.data.categories);
    }
    load();
  }, []);

  return (
    <div className="p-6 sm:mx-20">
      <h2 className="text-2xl font-semibold mb-4 text-white ">Categories</h2>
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
          {categories.map((cat: any) => (
            <tr key={cat.id} className="border border-black">
              <td className="p-2 border border-black">
                {cat.image?.url ? (
                  <img src={cat.image.url} className="w-16 h-10 object-cover rounded" />
                ) : (
                  "No Image"
                )}
              </td>

              <td className="p-2 border border-black">{cat.name}</td>

              <td className="p-2 borde border-black">
                <Link
                  href={`/admin/menu/category/update/${cat.id}`}
                  className="text-blue-600 underline"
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
