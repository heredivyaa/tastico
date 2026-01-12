"use client";

import Link from "next/link";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type Props = {
  items: any[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export default function MenuItemsTable({
  items,
  page,
  totalPages,
  onPageChange,
}: Props) {
  const getPages = () => {
    const pages: (number | "...")[] = [];

    if (totalPages <= 4) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    pages.push(1);

    if (page > 3) pages.push("...");

    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);

    for (let i = start; i <= end; i++) pages.push(i);

    if (page < totalPages - 2) pages.push("...");

    pages.push(totalPages);

    return pages;
  };

  return (
    <>
      {/* TABLE */}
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
          {items.map((item) => (
            <tr key={item.id} className="bg-white">
              {/* Image */}
              <td className="p-2 border text-center">
                {item.image?.url ? (
                  <img
                    src={item.image.url}
                    alt={item.name}
                    className="w-20 mx-auto rounded object-cover"
                  />
                ) : (
                  <span className="text-gray-400 text-sm">No Image</span>
                )}
              </td>

              {/* Name */}
              <td className="p-2 border">{item.name}</td>

              {/* Price */}
              <td className="p-2 border">₹{item.price}</td>

              {/* Category */}
              <td className="p-2 border">
                {item.category?.name || "—"}
                {item.isVeg ? (
                  <span className="inline-flex items-center text-green-600 p-2 font-medium">
                    Veg
                  </span>
                ) : (
                  <span className="inline-flex items-center text-red-600 p-2 font-medium">
                    Non-Veg
                  </span>
                )}
              </td>


              {/* Action */}
              <td className="flex flex-col p-2 border space-y-1">
                <Link
                  href={`/admin/menu/items/ingredients/${item.id}`}
                  className="block text-blue-600 hover:underline"
                >
                  Manage Ingredient
                </Link>

                <Link
                  href={`/admin/menu/items/update/${item.id}`}
                  className="block text-blue-600 hover:underline"
                >
                  Edit
                </Link>
              </td>

            </tr>
          ))}

          {/* EMPTY STATE */}
          {items.length === 0 && (
            <tr>
              <td colSpan={6} className="p-4 text-center text-gray-500">
                No menu items found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center pt-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => onPageChange(page - 1)}
                  className={page === 1 ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>

              {getPages().map((p, i) => (
                <PaginationItem key={i}>
                  {p === "..." ? (
                    <span className="px-3 py-1 text-muted-foreground">...</span>
                  ) : (
                    <PaginationLink
                      isActive={p === page}
                      onClick={() => onPageChange(p)}
                    >
                      {p}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  onClick={() => onPageChange(page + 1)}
                  className={
                    page === totalPages
                      ? "pointer-events-none opacity-50"
                      : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </>
  );
}
