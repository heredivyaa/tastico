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
import { useDeleteMenuItem } from "@/hooks/admin/menu/useDeleteMenuItem";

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
  const { mutate: deleteItem, isPending } =
    useDeleteMenuItem();

  const handleDelete = (id: string) => {
    if (!confirm("Are you sure you want to delete this menu item?")) return;
    deleteItem(id);
  };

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
      {/* ================= TABLE ================= */}
      <div className="border border-border rounded-xl overflow-hidden bg-card p-0">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 text-center text-muted-foreground">
                Image
              </th>
              <th className="p-3 text-left text-muted-foreground">
                Name
              </th>
              <th className="p-3 text-left text-muted-foreground">
                Price
              </th>
              <th className="p-3 text-left text-muted-foreground">
                Category
              </th>
              <th className="p-3 text-left text-muted-foreground">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                className="border-t border-border hover:bg-muted/50 transition"
              >
                {/* IMAGE */}
                <td className="p-3 text-center align-middle">
                  {item.image?.url ? (
                    <img
                      src={item.image.url}
                      alt={item.name}
                      className="w-20 h-12 object-cover rounded-md mx-auto"
                    />
                  ) : (
                    <span className="text-muted-foreground text-sm">
                      No Image
                    </span>
                  )}
                </td>

                {/* NAME */}
                <td className="p-3 font-medium text-foreground align-middle">
                  {item.name}
                </td>

                {/* PRICE */}
                <td className="p-3 align-middle">
                  ₹{item.price}
                </td>

                {/* CATEGORY */}
                <td className="p-3 align-middle ">
                  <div className="flex flex-col items-center">
                    <span>
                      {item.category?.name || "—"}
                    </span>
                    <span
                      className={`text-xs font-semibold ${item.isVeg
                          ? "text-success-500"
                          : "text-error-500"
                        }`}
                    >
                      {item.isVeg ? "Veg" : "Non-Veg"}
                    </span>
                  </div>
                </td>

                {/* ACTIONS */}
                <td className="p-3 align-middle">
                  <div className="flex flex-col items-center space-y-1 text-sm">
                    <Link
                      href={`/admin/menu/items/ingredients/${item.id}`}
                      className="text-primary hover:underline"
                    >
                      Manage Ingredient
                    </Link>

                    <Link
                      href={`/admin/menu/items/update/${item.id}`}
                      className="text-primary hover:underline"
                    >
                      Edit
                    </Link>

                    <button
                      disabled={isPending}
                      onClick={() => handleDelete(item.id)}
                      className="text-error-500 hover:underline disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {items.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="p-6 text-center text-muted-foreground"
                >
                  No menu items found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>


      {/* ================= PAGINATION ================= */}
      {totalPages > 1 && (
        <div className="flex justify-center pt-4">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => onPageChange(page - 1)}
                  className={
                    page === 1
                      ? "pointer-events-none opacity-50"
                      : ""
                  }
                />
              </PaginationItem>

              {getPages().map((p, i) => (
                <PaginationItem key={i}>
                  {p === "..." ? (
                    <span className="px-3 py-1 text-muted-foreground">
                      ...
                    </span>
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
