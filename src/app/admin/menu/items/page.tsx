"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { menuService } from "@/services/menu.service";

export default function MenuItemList() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadItems() {
      try {
        const res = await menuService.list();
        setItems(res.data.items || []); // ✅ FIXED
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, []);

  if (loading) return <div className="p-6">Loading menu items...</div>;

  return (
    <div className="p-6 sm:mx-20">
      <h2 className="text-xl font-semibold mb-4">Menu Items</h2>
      <div className="mb-4 flex justify-end">
        <Link
          href="/admin/menu/items/add"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Item
        </Link>
      </div>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item: any) => (
            <tr key={item.id}>
              <td className="p-2 border">
                {item.image?.url ? (
                  <img
                    src={item.image.url}
                    className="w-16 h-10 object-cover rounded"
                  />
                ) : (
                  "No Image"
                )}
              </td>

              <td className="p-2 border">{item.name}</td>
              <td className="p-2 border">₹{item.price}</td>
              <td className="p-2 border">{item.category?.name || "—"}</td>

              <td className="p-2 border">
                <Link
                  className="text-blue-600 underline"
                  href={`/admin/menu/items/update/${item.id}`}
                >
                  Edit
                </Link>
              </td>
            </tr>
          ))}

          {items.length === 0 && (
            <tr>
              <td colSpan={5} className="p-4 text-center text-gray-500">
                No menu items found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
