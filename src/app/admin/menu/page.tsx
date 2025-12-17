"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Utensils, BookOpen, ListOrdered, Filter } from "lucide-react";

export default function MenuDashboard() {
  const [filters, setFilters] = useState({
    cuisineId: "",
    categoryId: "",
  });

  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalCuisines: 0,
    totalCategories: 0,
    totalMenuItems: 0,
  });

  const [cuisines, setCuisines] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  // ---------------------------
  // FETCH CUISINES + CATEGORIES
  // ---------------------------
  async function loadFilters() {
    try {
      const [cui, cat] = await Promise.all([
        axios.get("/api/admin/dashboard/menu/cuisine/list"),
        axios.get("/api/admin/dashboard/menu/category/list"),
      ]);

      // Backend returns { success:true, cuisines:[] }
      setCuisines(cui.data.data.cuisines || []);
      setCategories(cat.data.data.categories || []);
    } catch (error) {
      console.error("Filter load error:", error);
    }
  }

  // ---------------------------
  // FETCH STATS
  // ---------------------------
  async function loadStats() {
    try {
      const params = new URLSearchParams();

      if (filters.cuisineId) params.append("cuisineId", filters.cuisineId);
      if (filters.categoryId) params.append("categoryId", filters.categoryId);

      const res = await axios.get(
        "/api/admin/dashboard/menu/stats?" + params.toString()
      );
      console.log(res);
      // Backend returns: { totalCuisines, totalCategories, totalMenuItems }
      setStats({
        totalCuisines: res.data.data.totalCuisines || 0,
        totalCategories: res.data.data.totalCategories || 0,
        totalMenuItems: res.data.data.totalMenuItems || 0,
      });
    } catch (error) {
      console.error("Stats load error:", error);
    }
  }

  // Initial Load
  useEffect(() => {
    async function init() {
      await loadFilters();
      await loadStats();
      setLoading(false);
    }
    init();
  }, []);

  // Re-load stats whenever filters change
  useEffect(() => {
    if (!loading) loadStats();
  }, [filters]);

  if (loading)
    return (
      <p className="text-center mt-10 text-gray-500 animate-pulse">
        Loading...
      </p>
    );

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-10">
      {/* HEADER */}
      <div>
        <h1 className="text-4xl font-bold text-white">Menu Management</h1>
        <p className="text-gray-300">
          Manage cuisines, categories, and menu items.
        </p>
      </div>

      {/* FILTER SECTION */}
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
              setFilters({ ...filters, cuisineId: e.target.value })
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
              setFilters({ ...filters, categoryId: e.target.value })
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

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Cuisines */}
        <div className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800 text-lg">Cuisines</h3>
            <Utensils className="text-[#800020] w-10 h-10" />
          </div>
          <p className="text-3xl font-bold mt-2">{stats.totalCuisines}</p>
        </div>

        {/* Categories */}
        <div className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800 text-lg">Categories</h3>
            <BookOpen className="text-[#800020] w-10 h-10" />
          </div>
          <p className="text-3xl font-bold mt-2">{stats.totalCategories}</p>
        </div>

        {/* Menu Items */}
        <div className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800 text-lg">Menu Items</h3>
            <ListOrdered className="text-[#800020] w-10 h-10" />
          </div>
          <p className="text-3xl font-bold mt-2">{stats.totalMenuItems}</p>
        </div>
      </div>

      {/* MANAGEMENT LINKS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
        <Link
          href="/admin/menu/cuisine/list"
          className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800 text-lg">
              Manage Cuisines
            </h3>
            <Utensils className="text-[#800020] w-10 h-10" />
          </div>
        </Link>

        <Link
          href="/admin/menu/category/list"
          className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800 text-lg">
              Manage Categories
            </h3>
            <BookOpen className="text-[#800020] w-10 h-10" />
          </div>
        </Link>

        <Link
          href="/admin/menu/items"
          className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800 text-lg">
              Manage Items
            </h3>
            <ListOrdered className="text-[#800020] w-10 h-10" />
          </div>
        </Link>
      </div>
    </div>
  );
}
