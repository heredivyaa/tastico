"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { menuService } from "@/services/menu.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function EditMenuItemPage() {
  const { id }: any = useParams();

  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<any[]>([]);
  const [cuisines, setCuisines] = useState<any[]>([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    weight: "",
    description: "",
    categoryId: "",
    cuisineId: "",
    image: "",
  });

  // -----------------------------
  // LOAD MENU ITEM + CATEGORY/CUISINE LIST
  // -----------------------------
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);

        const itemRes = await menuService.getItem(id);
        const categoryRes = await menuService.getCategories();
        const cuisineRes = await menuService.getCuisines();

        const item = itemRes.data.item;

        setForm({
          name: item.name,
          price: item.price,
          weight: item.weight,
          description: item.description || "",
          categoryId: item.categoryId,
          cuisineId: item.cuisineId,
          image: item.image?.url || "",
        });

        setCategories(categoryRes.data.categories);
        setCuisines(cuisineRes.data.cuisines);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  // -----------------------------
  // IMAGE FILE → BASE64
  // -----------------------------
  async function handleImageChange(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () =>
      setForm((prev) => ({ ...prev, image: reader.result as string }));
    reader.readAsDataURL(file);
  }

  // -----------------------------
  // SUBMIT UPDATE
  // -----------------------------
  async function handleUpdate() {
    await menuService.updateItem(id, form);
    alert("Menu item updated!");
  }

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-2xl">
      <h2 className="text-xl font-semibold mb-6">Edit Menu Item</h2>

      {/* Name */}
      <div className="mb-4">
        <label className="text-sm font-medium">Name</label>
        <Input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      {/* Price */}
      <div className="mb-4">
        <label className="text-sm font-medium">Price</label>
        <Input
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
      </div>

      {/* Weight */}
      <div className="mb-4">
        <label className="text-sm font-medium">Weight (grams)</label>
        <Input
          type="number"
          value={form.weight}
          onChange={(e) => setForm({ ...form, weight: e.target.value })}
        />
      </div>

      {/* Description */}
      <div className="mb-4">
        <label className="text-sm font-medium">Description</label>
        <Textarea
          className="min-h-[80px]"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>

      {/* Category */}
      <div className="mb-4">
        <label className="text-sm font-medium">Category</label>
        <select
          className="border rounded p-2 w-full"
          value={form.categoryId}
          onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
        >
          <option value="">Select Category</option>
          {categories.map((cat: any) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Cuisine */}
      <div className="mb-4">
        <label className="text-sm font-medium">Cuisine</label>
        <select
          className="border rounded p-2 w-full"
          value={form.cuisineId}
          onChange={(e) => setForm({ ...form, cuisineId: e.target.value })}
        >
          <option value="">Select Cuisine</option>
          {cuisines.map((cui: any) => (
            <option key={cui.id} value={cui.id}>
              {cui.name}
            </option>
          ))}
        </select>
      </div>

      {/* Image Upload */}
      <div className="mb-4">
        <label className="text-sm font-medium">Image</label>
        <Input type="file" accept="image/*" onChange={handleImageChange} />

        {form.image && (
          <img
            src={form.image}
            className="w-32 h-24 object-cover rounded border mt-3"
          />
        )}
      </div>

      <Button onClick={handleUpdate} className="mt-4">
        Update Item
      </Button>
    </div>
  );
}
