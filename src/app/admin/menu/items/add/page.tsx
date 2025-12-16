"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select";
import { menuService } from "@/services/menu.service";

interface Cuisine {
  id: string;
  name: string;
}

interface Category {
  id: string;
  name: string;
}

interface MenuForm {
  name: string;
  description: string;
  price: number | "";
  weight: number | "";
  cuisineId: string;
  categoryId: string;
  image: string; // base64
}

export default function AddMenuItemPage() {
  const [cuisines, setCuisines] = useState<Cuisine[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<MenuForm>({
    name: "",
    description: "",
    price: "",
    weight: "",
    cuisineId: "",
    categoryId: "",
    image: "",
  });

  // ---------------- FETCH DATA ----------------
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const cuisineRes = await menuService.getCuisines();
    const categoryRes = await menuService.getCategories();

    setCuisines(cuisineRes?.data?.cuisines ?? []);
    setCategories(categoryRes?.data?.categories ?? []);
  }

  // ---------------- IMAGE HANDLER ----------------
  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const result = reader.result;

      // ✅ HARD type guard (this fixes the error)
      if (typeof result !== "string") return;

      setForm((prev) => ({
        ...prev,
        image: result, // ✅ string only
      }));
    };

    reader.readAsDataURL(file);
  };

  // ---------------- SUBMIT ----------------
  async function handleSubmit() {
    if (!form.name || form.price === "" || !form.cuisineId || !form.categoryId) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);

      await menuService.add({
        ...form,
        price: Number(form.price),
        weight: form.weight === "" ? null : Number(form.weight),
      });

      alert("Menu item added successfully!");

      // Reset form
      setForm({
        name: "",
        description: "",
        price: "",
        weight: "",
        cuisineId: "",
        categoryId: "",
        image: "",
      });
    } finally {
      setLoading(false);
    }
  }

  // ---------------- UI ----------------
  return (
    <div className="p-6 max-w-xl space-y-4 bg-amber-100 rounded-xl">
      <h2 className="text-xl font-semibold mb-4">Add Menu Item</h2>

      {/* Name */}
      <Input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      {/* Description */}
      <Input
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      {/* Price */}
      <Input
        placeholder="Price"
        type="number"
        value={form.price}
        onChange={(e) =>
          setForm({ ...form, price: e.target.value === "" ? "" : Number(e.target.value) })
        }
      />

      {/* Weight */}
      <Input
        placeholder="Weight (grams)"
        type="number"
        value={form.weight}
        onChange={(e) =>
          setForm({ ...form, weight: e.target.value === "" ? "" : Number(e.target.value) })
        }
      />

      {/* Cuisine */}
      <Select
        value={form.cuisineId}
        onValueChange={(value) => setForm({ ...form, cuisineId: value })}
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

      {/* Category */}
      <Select
        value={form.categoryId}
        onValueChange={(value) => setForm({ ...form, categoryId: value })}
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

      {/* Image Upload */}
      <Input type="file" accept="image/*" onChange={handleImage} />

      {form.image && (
        <img
          src={form.image}
          alt="Preview"
          className="w-28 h-20 rounded border object-cover"
        />
      )}

      <Button onClick={handleSubmit} disabled={loading}>
        {loading ? "Saving..." : "Add Item"}
      </Button>
    </div>
  );
}
