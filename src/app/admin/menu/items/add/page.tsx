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
import { X } from "lucide-react";

import {
  useCuisines,
  useCategories,
  useAddMenu,
} from "@/hooks/menu";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { toast } from "react-toastify";

/* ================= TYPES ================= */

interface MenuForm {
  name: string;
  description: string;
  price: number | "";
  weight: number | "";
  cuisineId: string;
  categoryId: string;
  image: string | null;
  isVeg: boolean, 
}

/* ================= PAGE ================= */

export default function AddMenuItemPage() {
  const router = useRouter();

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
    image: null,
    isVeg: true, // ✅ DEFAULT VEG
  });

  /* ================= IMAGE ================= */

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({
          ...prev,
          image: reader.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
  }

  /* ================= SUBMIT ================= */

  async function handleSubmit() {
    if (!form.name || form.price === "" || !form.cuisineId || !form.categoryId) {
      alert("Please fill all required fields");
      return;
    }

    try {
      await addMenuMutation.mutateAsync({
        ...form,
        price: Number(form.price),
        weight: form.weight === "" ? null : Number(form.weight),
      });

      router.back();
      toast.success("Menu item added successfully!");
    } catch (e) {
      toast.error('Somthing went Worng');
    }
  }

  if (cuisineLoading || categoryLoading) {
    return <p className="p-6 text-center">Loading form data...</p>;
  }

  /* ================= UI ================= */

  return (
    <div className="flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6 space-y-4">
        <GoToBackButton />

        {/* HEADER */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">
            Add Menu Item
          </h2>
          <p className="text-sm text-gray-500">
            Fill the details to create a new menu item
          </p>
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
                  price:
                    e.target.value === "" ? "" : Number(e.target.value),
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
                  weight:
                    e.target.value === "" ? "" : Number(e.target.value),
                })
              }
            />
          </div>

          {/* Menu item Catecory */}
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

          {/* Menu item Cusines */}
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
          {/* VEG / NON-VEG */}
          <div className="space-y-1">
            <p className="text-sm font-medium">Food Type *</p>

            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="isVeg"
                  checked={form.isVeg === true}
                  onChange={() =>
                    setForm((prev) => ({ ...prev, isVeg: true }))
                  }
                />
                <span className="text-green-600 font-medium">Veg</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="isVeg"
                  checked={form.isVeg === false}
                  onChange={() =>
                    setForm((prev) => ({ ...prev, isVeg: false }))
                  }
                />
                <span className="text-red-600 font-medium">Non-Veg</span>
              </label>
            </div>
          </div>


          {/* IMAGE */}
          <div className="space-y-2">
            <Input type="file" accept="image/*" onChange={handleImage} />

            {form.image && (
              <div className="relative w-full max-w-xs">
                <img
                  src={form.image}
                  alt="Preview"
                  className="w-full h-40 object-cover rounded-lg border"
                />

                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, image: null }))
                  }
                  className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1 hover:bg-black"
                >
                  <X size={14} />
                </button>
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
