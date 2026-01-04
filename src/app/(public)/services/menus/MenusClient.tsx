"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";

import { useMenus } from "@/hooks/services/menu/useMenus";
import { useMenuCategories, useMenuCuisines } from "@/hooks/services/menu/useMenuFilters";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { Spinner } from "@/components/ui/spinner";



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
    return <div className="pt-32"><Spinner size={50}/></div>
  }

  return (
    <div className="max-w-7xl mx-auto p-2 space-y-4">
      <GoToBackButton/>
      {/* FILTER BAR */}
      <div className="grid md:grid-cols-2 gap-4 flex">
        <div>
          <select
            className="border p-2 rounded"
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
            className="border p-2 rounded"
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

      {/* MENU GRID */}
      <div className="grid md:grid-cols-4 gap-2">
        {menus.map((m: any) => (
          <Link
            key={m.id}
            href={`/services/menus/${m.id}`}
            className="border rounded-xl p-4 hover:shadow transition bg-white"
          >
            <Image
              src={m.image?.url || "/placeholder.png"}
              alt={m.name}
              width={300}
              height={200}
              unoptimized
              className="rounded h-32 w-full object-cover"
            />

            <h3 className="mt-2 font-semibold">{m.name}</h3>
            <p className="text-sm">₹{m.price}</p>
            <p className="text-xs text-gray-500">
              {m.category?.name} • {m.cuisine?.name}
            </p>
          </Link>
        ))}
      </div>

      {!menus.length && (
        <p className="text-center text-gray-500">
          No menus found
        </p>
      )}
    </div>
  );
}
