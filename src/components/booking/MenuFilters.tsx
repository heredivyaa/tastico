"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";

type Props = {
  search: string;
  onSearch: (v: string) => void;
  category: string;
  cuisine: string;
  categories: any[];
  cuisines: any[];
  onCategoryChange: (v: string) => void;
  onCuisineChange: (v: string) => void;
};

export default function MenuFilters({
  search,
  onSearch,
  category,
  cuisine,
  categories,
  cuisines,
  onCategoryChange,
  onCuisineChange,
}: Props) {
  const [inputValue, setInputValue] = useState(search);

  useEffect(() => {
    // Trigger search only when 3+ chars or cleared
    if (inputValue.length >= 3 || inputValue.length === 0) {
      onSearch(inputValue);
    }
  }, [inputValue, onSearch]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {/* SEARCH */}
      <Input
        placeholder="Search menu items…"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      {/* CATEGORY */}
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="
          h-10 w-full rounded-md
          bg-card text-foreground
          border border-border
          px-3 text-sm
          focus:outline-none
          focus:ring-2 focus:ring-ring
        "
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {/* CUISINE */}
      <select
        value={cuisine}
        onChange={(e) => onCuisineChange(e.target.value)}
        className="
          h-10 w-full rounded-md
          bg-card text-foreground
          border border-border
          px-3 text-sm
          focus:outline-none
          focus:ring-2 focus:ring-ring
        "
      >
        <option value="">All Cuisines</option>
        {cuisines.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}
