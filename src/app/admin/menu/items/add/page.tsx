"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
  image: string;
}

/* ================= PAGE ================= */

export default function AddMenuItemPage() {
  const router = useRouter(); // ✅ added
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

  /* ================= IMAGE ================= */

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") return;

      setForm((prev) => ({ ...prev, image: result }));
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
    router.back(); // ⬅ go back after success
  }

  if (cuisineLoading || categoryLoading) {
    return <p className="p-6 text-center">Loading form data...</p>;
  }

  /* ================= UI ================= */

  return (
    <div className="flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8 space-y-6">
        
        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Add Menu Item</h2>
            <p className="text-sm text-gray-500">
              Fill the details to create a new menu item
            </p>
          </div>

          {/* GO BACK BUTTON */}
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="whitespace-nowrap"
          >
            ← Go Back
          </Button>
        </div>

        {/* FORM */}
        <div className="space-y-4">
          <Input
            placeholder="Item Name *"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <Input
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              type="number"
              placeholder="Price *"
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
          </div>

          <Select
            value={form.cuisineId}
            onValueChange={(v) =>
              setForm({ ...form, cuisineId: v })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Cuisine *" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {cuisines.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={form.categoryId}
            onValueChange={(v) =>
              setForm({ ...form, categoryId: v })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Category *" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* IMAGE */}
          <div className="space-y-2">
            <Input type="file" accept="image/*" onChange={handleImage} />

            {form.image && (
              <div className="flex justify-center">
                <img
                  src={form.image}
                  alt="Preview"
                  className="w-32 h-24 rounded-lg border object-cover"
                />
              </div>
            )}
          </div>

          <Button
            onClick={handleSubmit}
            disabled={addMenuMutation.isPending}
            className="w-full"
          >
            {addMenuMutation.isPending ? "Saving..." : "Add Menu Item"}
          </Button>
        </div>
      </div>
    </div>
  );
}
