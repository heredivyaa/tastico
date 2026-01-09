"use client";

import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  addMenuItem,
  removeMenuItem,
  setBookingField,
} from "@/store/booking/booking.slice";
import { useRouter } from "next/navigation";
import { useMenus } from "@/hooks/menu/useMenus";
import {
  useMenuCategories,
  useMenuCuisines,
} from "@/hooks/services/menu/useMenuFilters";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";

import MenuFilters from "@/components/booking/MenuFilters";
import MenuList from "@/components/booking/MenuList";

const ITEMS_PER_PAGE = 5;

export default function MenuPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const booking = useSelector((state: RootState) => state.booking);

  const { data, isLoading } = useMenus();
  const { data: categories = [] } = useMenuCategories();
  const { data: cuisines = [] } = useMenuCuisines();

  const menus = data?.menus ?? [];

  /* ---------------- FILTER STATE ---------------- */
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [page, setPage] = useState(1);

  const isChefOrCook =
    booking.serviceCategory.includes("CHEF") ||
    booking.serviceCategory.includes("COOK");

  const isMenuAdded = (menuId: string) =>
    booking.menuItems.some((m) => m.menuItemId === menuId);

  /* ---------------- FILTER LOGIC ---------------- */
  const filteredMenus = useMemo(() => {
    return menus.filter((m: any) => {
      const matchesSearch = m.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory = category
        ? m.category?.id === category
        : true;

      const matchesCuisine = cuisine
        ? m.cuisine?.id === cuisine
        : true;

      return matchesSearch && matchesCategory && matchesCuisine;
    });
  }, [menus, search, category, cuisine]);

  /* ---------------- PAGINATION ---------------- */
  const totalPages = Math.ceil(filteredMenus.length / ITEMS_PER_PAGE);

  const paginatedMenus = filteredMenus.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setPage(1);
  }, [search, category, cuisine]);

  if (isLoading) {
    return (
      <div className="min-h-[300px] flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6 bg-white rounded-lg shadow">

      <h1 className="text-xl sm:text-2xl font-bold">
        Select Menu
      </h1>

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

      <MenuList
        menus={paginatedMenus}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        isMenuAdded={isMenuAdded}
        onView={(id) => router.push(`/services/menus/${id}`)}
        onAdd={(id) =>
          dispatch(addMenuItem({ menuItemId: id }))
        }
        onRemove={(id) => dispatch(removeMenuItem(id))}
      />

      <Separator />

      <Textarea
        rows={4}
        placeholder="Special instructions..."
        value={booking.specialInstructions}
        onChange={(e) =>
          dispatch(
            setBookingField({
              key: "specialInstructions",
              value: e.target.value,
            })
          )
        }
      />

      <Button
        disabled={isChefOrCook && booking.menuItems.length === 0}
        onClick={() => router.push("/user/booking/create/review")}
        className="w-full"
      >
        Continue
      </Button>
    </div>
  );
}
