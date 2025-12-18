"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select";

import {
  useCuisines,
  useCategories,
  useAddMenu,
} from "@/hooks/menu";

/* ================= TYPES ================= */

interface MenuForm {
  name: string;
  description: string;
  price: number | "";
  weight: number | "";
  cuisineId: string;
  categoryId: string;
  image: string; // ✅ STRING ONLY
}

/* ================= PAGE ================= */

export default function AddMenuItemPage() {
  const { data: cuisineData, isLoading: cuisineLoading } = useCuisines();
  const { data: categoryData, isLoading: categoryLoading } = useCategories();
  const addMenuMutation = useAddMenu();

  const cuisines = cuisineData?.cuisines ?? [];
  const categories = categoryData?.categories ?? [];

  const [form, setForm] = useState<MenuForm>({
    name: "",
    description: "",
    price: "",
    weight: "",
    cuisineId: "",
    categoryId: "",
    image: "",
  });

  /* ================= IMAGE HANDLER (FIXED) ================= */

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result; // 👈 STORE LOCALLY

      if (typeof result !== "string") return; // 👈 HARD GUARD

      setForm((prev) => ({
        ...prev,
        image: result, // ✅ NOW TS KNOWS IT IS STRING
      }));
    };

    reader.readAsDataURL(file);
  };

  /* ================= SUBMIT ================= */

  async function handleSubmit() {
    if (!form.name || form.price === "" || !form.cuisineId || !form.categoryId) {
      alert("Please fill all required fields");
      return;
    }

    await addMenuMutation.mutateAsync({
      ...form,
      price: Number(form.price),
      weight: form.weight === "" ? null : Number(form.weight),
    });

    alert("Menu item added successfully!");

    setForm({
      name: "",
      description: "",
      price: "",
      weight: "",
      cuisineId: "",
      categoryId: "",
      image: "",
    });
  }

  if (cuisineLoading || categoryLoading) {
    return <p className="p-6">Loading form data...</p>;
  }

  /* ================= UI ================= */

  return (
    <div className="p-6 max-w-xl space-y-4 bg-amber-100 rounded-xl">
      <h2 className="text-xl font-semibold">Add Menu Item</h2>

      <Input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <Input
        placeholder="Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <Input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) =>
          setForm({
            ...form,
            price: e.target.value === "" ? "" : Number(e.target.value),
          })
        }
      />

      <Input
        type="number"
        placeholder="Weight (grams)"
        value={form.weight}
        onChange={(e) =>
          setForm({
            ...form,
            weight: e.target.value === "" ? "" : Number(e.target.value),
          })
        }
      />

      <Select
        value={form.cuisineId}
        onValueChange={(v) => setForm({ ...form, cuisineId: v })}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Cuisine" />
        </SelectTrigger>
        <SelectContent>
          {cuisines.map((c) => (
            <SelectItem key={c.id} value={c.id}>
              {c.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={form.categoryId}
        onValueChange={(v) => setForm({ ...form, categoryId: v })}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Category" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((cat) => (
            <SelectItem key={cat.id} value={cat.id}>
              {cat.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Input type="file" accept="image/*" onChange={handleImage} />

      {form.image && (
        <img
          src={form.image}
          alt="Preview"
          className="w-28 h-20 rounded border object-cover"
        />
      )}

      <Button
        onClick={handleSubmit}
        disabled={addMenuMutation.isPending}
      >
        {addMenuMutation.isPending ? "Saving..." : "Add Item"}
      </Button>
    </div>
  );
}
