"use client";

import Link from "next/link";
import { Utensils, BookOpen, ListOrdered, Filter } from "lucide-react";
import { useState } from "react";

import { useMenuFilters } from "@/hooks/admin/menu/useMenuFilters";
import { useMenuStats } from "@/hooks/admin/menu/useMenuStats";
import { Spinner } from "@/components/ui/spinner";

export default function MenuDashboard() {
  const [filters, setFilters] = useState({
    cuisineId: "",
    categoryId: "",
  });

  // 🔹 Filters (cuisines + categories)
  const {
    data: filterData,
    isLoading: filtersLoading,
  } = useMenuFilters();

  // 🔹 Stats (depends on filters)
  const {
    data: stats = {
      totalCuisines: 0,
      totalCategories: 0,
      totalMenuItems: 0,
    },
    isLoading: statsLoading,
  } = useMenuStats(filters);

  // ---------------- LOADING ----------------
  if (filtersLoading || statsLoading) {
    return (
      <div className="flex justify-center items-center mt-20">
        <Spinner size={50} />
      </div>
    );
  }

  const cuisines = filterData?.cuisines ?? [];
  const categories = filterData?.categories ?? [];

  return (
    <div className="p-2 max-w-6xl mx-auto space-y-10">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          Menu Management
        </h1>
        <p className="text-gray-300">
          Manage cuisines, categories, and menu items.
        </p>
      </div>

      {/* ================= FILTER SECTION ================= */}
      <div className="bg-white shadow-lg p-5 rounded-xl border space-y-4">
        <div className="flex items-center gap-2">
          <Filter className="text-[#800020]" />
          <h2 className="text-xl font-semibold">Filters</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Cuisine Filter */}
          <select
            className="border p-2 rounded"
            value={filters.cuisineId}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                cuisineId: e.target.value,
              }))
            }
          >
            <option value="">All Cuisines</option>
            {cuisines.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Category Filter */}
          <select
            className="border p-2 rounded"
            value={filters.categoryId}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                categoryId: e.target.value,
              }))
            }
          >
            <option value="">All Categories</option>
            {categories.map((cat: any) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

        {/* Cuisines */}
        <StatCard
          label="Cuisines"
          value={stats.totalCuisines}
          icon={<Utensils className="text-[#800020] w-10 h-10" />}
        />

        {/* Categories */}
        <StatCard
          label="Categories"
          value={stats.totalCategories}
          icon={<BookOpen className="text-[#800020] w-10 h-10" />}
        />

        {/* Menu Items */}
        <StatCard
          label="Menu Items"
          value={stats.totalMenuItems}
          icon={<ListOrdered className="text-[#800020] w-10 h-10" />}
        />

      </div>

      {/* ================= MANAGEMENT LINKS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">

        <DashboardLink
          href="/admin/menu/cuisine/list"
          label="Manage Cuisines"
          icon={<Utensils className="text-[#800020] w-10 h-10" />}
        />

        <DashboardLink
          href="/admin/menu/category/list"
          label="Manage Categories"
          icon={<BookOpen className="text-[#800020] w-10 h-10" />}
        />

        <DashboardLink
          href="/admin/menu/items"
          label="Manage Items"
          icon={<ListOrdered className="text-[#800020] w-10 h-10" />}
        />
        <DashboardLink
          href="/admin/menu/ingredient"
          label="Manage ingredient"
          icon={<ListOrdered className="text-[#800020] w-10 h-10" />}
        />

      </div>
    </div>
  );
}

/* ================= REUSABLE COMPONENTS ================= */

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800 text-lg">
          {label}
        </h3>
        {icon}
      </div>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}

function DashboardLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800 text-lg">
          {label}
        </h3>
        {icon}
      </div>
    </Link>
  );
}
