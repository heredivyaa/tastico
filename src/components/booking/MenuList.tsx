"use client";

import MenuItemCard from "@/components/booking/MenuItemCard";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type Props = {
  menus: any[];
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
  isMenuAdded: (id: string) => boolean;
  onView: (id: string) => void;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function MenuList({
  menus,
  page,
  totalPages,
  onPageChange,
  isMenuAdded,
  onView,
  onAdd,
  onRemove,
}: Props) {
  const getPages = () => {
    const pages: (number | "...")[] = [];

    if (totalPages <= 4) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    pages.push(1);

    if (page > 3) {
      pages.push("...");
    }

    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (page < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  };

  return (
    <>
      <div className="space-y-3">
        {menus.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            added={isMenuAdded(item.id)}
            onView={() => onView(item.id)}
            onAdd={() => onAdd(item.id)}
            onRemove={() => onRemove(item.id)}
          />
        ))}
      </div>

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

              {getPages().map((p, index) => (
                <PaginationItem key={index}>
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
