"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

import { useMenus } from "@/hooks/services/menu/useMenus";
import {
  useMenuCategories,
  useMenuCuisines,
} from "@/hooks/services/menu/useMenuFilters";

import GoToBackButton from "@/components/shared/GoToBackButton";
import { Spinner } from "@/components/ui/spinner";
import MenuCard from "@/components/services/MenuCard";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Input } from "@/components/ui/input";

export default function MenusClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categoryId = searchParams.get("categoryId") ?? "";
  const cuisineId = searchParams.get("cuisineId") ?? "";
  const page = Number(searchParams.get("page") || 1);
  const search = searchParams.get("search") ?? "";

  const [searchInput, setSearchInput] = useState(search);

  const { data: categories = [] } = useMenuCategories();
  const { data: cuisines = [] } = useMenuCuisines();

  const { data, isLoading, isFetching } = useMenus({
    categoryId,
    cuisineId,
    search,
    page,
  });

  const menus = data?.menus ?? [];
  const pagination = data?.pagination;

  /* ---------------- HELPERS ---------------- */
  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (key !== "page") params.delete("page");
    value ? params.set(key, value) : params.delete(key);

    router.replace(`/services/menus?${params.toString()}`, {
      scroll: false,
    });
  }

  function goToPage(pageNumber: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(pageNumber));

    router.replace(`/services/menus?${params.toString()}`, {
      scroll: false,
    });
  }

  /* ---------------- DEBOUNCE SEARCH ---------------- */
  useEffect(() => {
    const timer = setTimeout(() => {
      updateFilter("search", searchInput);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput]);

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="pt-32 min-h-screen flex justify-center bg-background">
        <Spinner size={50} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-2 space-y-6 min-h-screen bg-background">
      <GoToBackButton />

      {/* ---------------- FILTER BAR ---------------- */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* SEARCH */}
        <Input
          type="text"
          placeholder="Search menus..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />

        {/* CATEGORY */}
        <select
          className="
            w-full rounded-md px-3 py-2
            bg-card text-foreground
            border border-border
            focus:outline-none focus:ring-2 focus:ring-ring
          "
          value={categoryId}
          onChange={(e) => updateFilter("categoryId", e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((c: any) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* CUISINE */}
        <select
          className="
            w-full rounded-md px-3 py-2
            bg-card text-foreground
            border border-border
            focus:outline-none focus:ring-2 focus:ring-ring
          "
          value={cuisineId}
          onChange={(e) => updateFilter("cuisineId", e.target.value)}
        >
          <option value="">All Cuisines</option>
          {cuisines.map((c: any) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* ---------------- MENU GRID ---------------- */}
      <div className="relative">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {menus.map((menu: any) => (
            <MenuCard key={menu.id} menu={menu} />
          ))}
        </div>

        {isFetching && (
          <div className="
            absolute inset-0
            flex items-center justify-center
            bg-background/60 backdrop-blur-sm
            rounded-xl
          ">
            <Spinner size={40} />
          </div>
        )}
      </div>

      {/* ---------------- EMPTY STATE ---------------- */}
      {!menus.length && (
        <p className="text-center text-muted-foreground pt-10">
          {search
            ? `No results found for "${search}"`
            : "No menus found"}
        </p>
      )}

      {/* ---------------- PAGINATION ---------------- */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center pt-6">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => goToPage(page - 1)}
                  className={page === 1 ? "pointer-events-none opacity-50" : ""}
                />
              </PaginationItem>

              {Array.from(
                { length: pagination.totalPages },
                (_, i) => i + 1
              ).map((pageNumber) => {
                if (
                  pageNumber === 1 ||
                  pageNumber === pagination.totalPages ||
                  Math.abs(pageNumber - page) <= 1
                ) {
                  return (
                    <PaginationItem key={pageNumber}>
                      <PaginationLink
                        isActive={page === pageNumber}
                        onClick={() => goToPage(pageNumber)}
                      >
                        {pageNumber}
                      </PaginationLink>
                    </PaginationItem>
                  );
                }
                return null;
              })}

              <PaginationItem>
                <PaginationNext
                  onClick={() => goToPage(page + 1)}
                  className={
                    page === pagination.totalPages
                      ? "pointer-events-none opacity-50"
                      : ""
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}
