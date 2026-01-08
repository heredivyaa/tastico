"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";

import { useMenus } from "@/hooks/services/menu/useMenus";
import { useMenuCategories, useMenuCuisines } from "@/hooks/services/menu/useMenuFilters";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { Spinner } from "@/components/ui/spinner";
import MenuCard from "@/components/services/MenuCard";



export default function MenusClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categoryId = searchParams.get("categoryId") ?? "";
  const cuisineId = searchParams.get("cuisineId") ?? "";

  /* ---------------- QUERIES ---------------- */

  const { data: categories = [] } = useMenuCategories();
  const { data: cuisines = [] } = useMenuCuisines();
  console.log(categories, cuisines)

  const {
    data: menus = [],
    isLoading,
  } = useMenus({ categoryId, cuisineId });

  /* ---------------- UPDATE QUERY PARAMS ---------------- */

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    value ? params.set(key, value) : params.delete(key);

    router.replace(`/services/menus?${params.toString()}`, {
      scroll: false,
    });
  }

  if (isLoading) {
    return <div className="pt-32 min-h-screen"><Spinner size={50} /></div>
  }

  return (
    <div className="max-w-7xl mx-auto p-2 space-y-4 min-h-screen">
      <GoToBackButton />
      {/* FILTER BAR */}
      <div className="grid md:grid-cols-2 gap-4 flex">
        <div >
          <select
            className="border p-2 rounded bg-white"
            value={categoryId}
            onChange={(e) =>
              updateFilter("categoryId", e.target.value)
            }
          >
            <option value="">All Categories</option>
            {categories.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            className="border p-2 rounded bg-white"
            value={cuisineId}
            onChange={(e) =>
              updateFilter("cuisineId", e.target.value)
            }
          >
            <option value="">All Cuisines</option>
            {cuisines.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* MENU GRID  */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {menus.map((menu: any) => (
          <MenuCard key={menu.id} menu={menu} />
        ))}
      </div>

      {!menus.length && (
        <p className="text-center text-gray-500">
          No menus found
        </p>
      )}

      {!menus.length && (
        <p className="text-center text-gray-500">
          No menus found
        </p>
      )}
    </div>
  );
}
