"use client";

import { useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import GoToBackButton from "@/components/shared/GoToBackButton";

import { useMenus } from "@/hooks/services/menu/useMenus";
import MenuFilters from "@/components/booking/MenuFilters";
import MenuItemsTable from "@/components/admin/menu/MenuItemsTable";
import {
  useMenuCategories,
  useMenuCuisines,
} from "@/hooks/services/menu/useMenuFilters";

const ITEMS_PER_PAGE = 10;

export default function MenuItemList() {
  /* ---------------- STATE ---------------- */
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [page, setPage] = useState(1);

  /* ---------------- DATA FETCH ---------------- */
  const {
    data,
    isLoading,
    isError,
  } = useMenus({
    search,
    categoryId: category || undefined,
    cuisineId: cuisine || undefined,
    page,
    limit: ITEMS_PER_PAGE,
  });
  const { data: categories = [] } = useMenuCategories();
  const { data: cuisines = [] } = useMenuCuisines();
  console.log(categories,cuisine);

  const menus = data?.menus ?? [];
  const totalPages = data?.pagination?.totalPages ?? 1;

  /* ---------------- LOADING ---------------- */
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
      <GoToBackButton />

      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white">Menu Items</h2>

        <Link href="/admin/menu/items/add">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            + Add Item
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <MenuFilters
              search={search}
              onSearch={setSearch}
              category={category}
              cuisine={cuisine}
              categories={categories}
              cuisines={cuisines}
              onCategoryChange={setCategory}
              onCuisineChange={setCuisine}
            />

      {/* Table */}
      <MenuItemsTable
        items={menus}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
