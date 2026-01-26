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

  /* ================= DATA ================= */

  const { data: filterData, isLoading: filtersLoading } =
    useMenuFilters();

  const {
    data: stats = {
      totalCuisines: 0,
      totalCategories: 0,
      totalMenuItems: 0,
    },
    isLoading: statsLoading,
  } = useMenuStats(filters);

  /* ================= EVENTS ================= */

  const handleCuisineChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setFilters((prev) => ({
      ...prev,
      cuisineId: e.target.value,
    }));
  };

  const handleCategoryChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setFilters((prev) => ({
      ...prev,
      categoryId: e.target.value,
    }));
  };

  /* ================= LOADING ================= */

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
    <div className="p-4 max-w-6xl mx-auto space-y-10">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-4xl font-bold">
          Menu Management
        </h1>
        <p className="text-muted-foreground">
          Manage cuisines, categories, and menu items.
        </p>
      </div>

      {/* ================= FILTERS ================= */}
      <div className="bg-card border border-border p-5 rounded-xl space-y-4">
        <div className="flex items-center gap-2">
          <Filter className="text-primary" />
          <h2 className="text-xl font-semibold">
            Filters
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Cuisine */}
          <select
            className="border border-border p-2 rounded bg-background"
            value={filters.cuisineId}
            onChange={handleCuisineChange}
          >
            <option value="">All Cuisines</option>
            {cuisines.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Category */}
          <select
            className="border border-border p-2 rounded bg-background"
            value={filters.categoryId}
            onChange={handleCategoryChange}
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
        <StatCard
          label="Cuisines"
          value={stats.totalCuisines}
          icon={<Utensils className="w-10 h-10 text-primary" />}
        />
        <StatCard
          label="Categories"
          value={stats.totalCategories}
          icon={<BookOpen className="w-10 h-10 text-primary" />}
        />
        <StatCard
          label="Menu Items"
          value={stats.totalMenuItems}
          icon={<ListOrdered className="w-10 h-10 text-primary" />}
        />
      </div>

      {/* ================= LINKS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <DashboardLink
          href="/admin/menu/cuisine/list"
          label="Manage Cuisines"
          icon={<Utensils className="w-10 h-10 text-primary" />}
        />
        <DashboardLink
          href="/admin/menu/category/list"
          label="Manage Categories"
          icon={<BookOpen className="w-10 h-10 text-primary" />}
        />
        <DashboardLink
          href="/admin/menu/items"
          label="Manage Items"
          icon={<ListOrdered className="w-10 h-10 text-primary" />}
        />
        <DashboardLink
          href="/admin/menu/ingredient"
          label="Manage Ingredients"
          icon={<ListOrdered className="w-10 h-10 text-primary" />}
        />
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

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
    <div className="bg-card border border-border rounded-xl p-6 transition hover:shadow-lg">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">
          {label}
        </h3>
        {icon}
      </div>
      <p className="text-3xl font-bold mt-2">
        {value}
      </p>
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
      className="bg-card border border-border rounded-xl p-6 transition hover:shadow-lg"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">
          {label}
        </h3>
        {icon}
      </div>
    </Link>
  );
}
