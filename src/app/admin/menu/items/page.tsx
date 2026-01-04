"use client";

import Link from "next/link";
import { useMenus } from "@/hooks/menu";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import GoToBackButton from "@/components/shared/GoToBackButton";

export default function MenuItemList() {
  const { data, isLoading ,isError} = useMenus();
  console.log(data);

  // ✅ SAFELY EXTRACT ITEMS
  const items = data?.menus ?? [];

  // ---------------- LOADING ----------------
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
        Failed to load menu items
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <GoToBackButton/>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold text-white">Menu Items</h2>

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
            <tr key={item.id} className="bg-white">
              <td className="p-2 flex items-center justify-center border ">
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
