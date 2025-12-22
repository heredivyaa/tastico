"use client";

import Link from "next/link";
import { useMenus } from "@/hooks/menu";
import { Button } from "@/components/ui/button";

export default function MenuItemList() {
  const { data, isLoading } = useMenus();
  console.log(data);

  // ✅ SAFELY EXTRACT ITEMS
  const items = data?.menus ?? [];

  // ---------------- LOADING ----------------
  if (isLoading) {
    return (
      <div className="p-6 sm:mx-20 text-center text-gray-500">
        Loading menu items...
      </div>
    );
  }

  return (
    <div className="p-2 sm:mx-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Menu Items</h2>

        <Link
          href="/admin/menu/items/add"
        >
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            + Add Item
          </Button>
        </Link>
      </div>

      <table className="w-full border border-gray-200">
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
            <tr key={item.id} className="bg-amber-100">
              <td className="p-2 flex items-center justify-center border border-black">
                {item.image?.url ? (
                  <img
                    src={item.image.url}
                    alt={item.name}
                    className="w-20 object-cover rounded"
                  />
                ) : (
                  <span className="text-gray-400 text-sm">No Image</span>
                )}
              </td>

              <td className="p-2 border border-black">{item.name}</td>

              <td className="p-2 border border-black">₹{item.price}</td>

              <td className="p-2 border border-black">
                {item.category?.name || "—"}
              </td>

              <td className="p-2 border border-black">
                <Link
                  href={`/admin/menu/items/update/${item.id}`}
                  className="text-blue-600 hover:underline"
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
