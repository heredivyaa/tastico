"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";

import { menuService } from "@/services/menu.service";
import axios from "axios";

export default function MenusPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categoryId = searchParams.get("categoryId") ?? "";
  const cuisineId = searchParams.get("cuisineId") ?? "";

  const [menus, setMenus] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [cuisines, setCuisines] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ---------------- LOAD FILTER DATA ----------------
  useEffect(() => {
    async function loadFilters() {
      try {
        const [catRes, cuiRes] = await Promise.all([
          menuService.getCategories(),
          menuService.getCuisines(),
        ]);

        setCategories(catRes?.data.categories ?? []);
        setCuisines(cuiRes?.data.cuisines ?? []);
      } catch (err) {
        console.error("Filter load error", err);
      }
    }

    loadFilters();
  }, []);

  // ---------------- LOAD MENUS ----------------
  useEffect(() => {
    async function loadMenus() {
      try {
        setLoading(true);

        const res = await axios.get("/api/services/menus/list", {
          params: {
            categoryId: categoryId || undefined,
            cuisineId: cuisineId || undefined,
          },
        });

        setMenus(res.data.menus ?? []);
      } catch (err) {
        console.error("Menu list error", err);
      } finally {
        setLoading(false);
      }
    }

    loadMenus();
  }, [categoryId, cuisineId]);

  // ---------------- UPDATE QUERY PARAMS ----------------
  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    value ? params.set(key, value) : params.delete(key);

    router.replace(`/services/menus?${params.toString()}`, {
      scroll: false,
    });
  }

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 bg-amber-50">

      {/* ---------------- FILTER BAR ---------------- */}
      <div className="grid md:grid-cols-2 gap-4">
        <select
          className="border p-2 rounded"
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

        <select
          className="border p-2 rounded"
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
      <div className="grid md:grid-cols-4 gap-6">
        {menus.map((m) => (
          <Link
            key={m.id}
            href={`/services/menus/${m.id}`}
            className="border rounded-xl p-4 hover:shadow"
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
