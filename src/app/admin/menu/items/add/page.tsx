"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectItem, SelectContent } from "@/components/ui/select";
import { menuService } from "@/services/menu.service";

export default function AddMenuItemPage() {
  const [cuisines, setCuisines] = useState([]);
  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    weight: "",
    cuisineId: "",
    categoryId: "",
    image: "",
  });

  // 🔥 Fetch cuisines & categories when page loads
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const cuisineRes = await menuService.getCuisines();
    const categoryRes = await menuService.getCategories();

    setCuisines(cuisineRes?.data.cuisines || []);
    setCategories(categoryRes?.data.categories || []);
  }

  // Handle Image upload (Base64)
  const handleImage = (e: any) => {
    const file = e.target.files?.[0];
    const reader = new FileReader();
    reader.onloadend = () => setForm({ ...form, image: reader.result });
    reader.readAsDataURL(file);
  };

  async function handleSubmit() {
    if (!form.name || !form.price || !form.cuisineId || !form.categoryId) {
      alert("Please fill all required fields");
      return;
    }

    await menuService.add(form);
    alert("Menu Item added!");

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
  }

  return (
    <div className="p-6 max-w-xl space-y-4 bg-amber-100">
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
        onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
      />

      {/* Weight */}
      <Input
        placeholder="Weight (grams)"
        type="number"
        value={form.weight}
        onChange={(e) => setForm({ ...form, weight: Number(e.target.value) })}
      />

      {/* Cuisine Dropdown */}
      <Select
        onValueChange={(value) => setForm({ ...form, cuisineId: value })}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Cuisine" />
        </SelectTrigger>
        <SelectContent>
          {cuisines.map((c: any) => (
            <SelectItem key={c.id} value={c.id}>
              {c.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Category Dropdown */}
      <Select
        onValueChange={(value) => setForm({ ...form, categoryId: value })}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Category" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((cat: any) => (
            <SelectItem key={cat.id} value={cat.id}>
              {cat.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Upload Image */}
      <Input type="file" accept="image/*" onChange={handleImage} />

      {form.image && (
        <img
          src={form.image}
          className="w-28 h-20 rounded border object-cover"
        />
      )}

      <Button onClick={handleSubmit}>Add Item</Button>
    </div>
  );
}
