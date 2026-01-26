"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { toast } from "react-toastify";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select";

import GoToBackButton from "@/components/shared/GoToBackButton";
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
  image: string | null;
  isVeg: boolean;
}

/* ================= PAGE ================= */

export default function AddMenuItemPage() {
  const router = useRouter();

  const { data: cuisineData, isLoading: cuisineLoading } = useCuisines();
  const { data: categoryData, isLoading: categoryLoading } = useCategories();
  const { mutateAsync: addMenu, isPending } = useAddMenu();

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
    isVeg: true,
  });

  /* ================= IMAGE ================= */

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be less than 2MB");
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
    if (
      !form.name.trim() ||
      form.price === "" ||
      !form.cuisineId ||
      !form.categoryId
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      await addMenu({
        ...form,
        price: Number(form.price),
        weight: form.weight === "" ? null : Number(form.weight),
      });

      toast.success("Menu item added successfully");
      router.back();
    } catch {
      toast.error("Something went wrong");
    }
  }

  /* ================= LOADING ================= */

  if (cuisineLoading || categoryLoading) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        Loading form data…
      </div>
    );
  }

  /* ================= UI ================= */

  return (
    <div className="flex justify-center p-4">
      <div
        className="w-full max-w-xl space-y-4
          bg-card border border-border rounded-2xl shadow-sm p-6"
      >
        <GoToBackButton />

        {/* HEADER */}
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
            Add Menu Item
          </h2>
          <p className="text-sm text-muted-foreground">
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

          {/* CATEGORY */}
          <Select
            value={form.categoryId}
            onValueChange={(v) =>
              setForm({ ...form, categoryId: v })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Category *" />
            </SelectTrigger>
            <SelectContent className="bg-primary-foreground">
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* CUISINE */}
          <Select
            value={form.cuisineId}
            onValueChange={(v) =>
              setForm({ ...form, cuisineId: v })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select Cuisine *" />
            </SelectTrigger>
            <SelectContent className="bg-primary-foreground">
              {cuisines.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* VEG / NON-VEG */}
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">
              Food Type *
            </p>

            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={form.isVeg === true}
                  onChange={() =>
                    setForm((prev) => ({ ...prev, isVeg: true }))
                  }
                />
                <span className="text-success-500 font-medium">
                  Veg
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  checked={form.isVeg === false}
                  onChange={() =>
                    setForm((prev) => ({ ...prev, isVeg: false }))
                  }
                />
                <span className="text-error-500 font-medium">
                  Non-Veg
                </span>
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
                  className="w-full h-40 object-cover rounded-lg
                    border border-border"
                />

                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, image: null }))
                  }
                  className="absolute top-2 right-2
                    bg-black/70 text-white rounded-full p-1
                    hover:bg-black"
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>

          {/* ACTION */}
          <Button
            onClick={handleSubmit}
            disabled={isPending}
            className="w-full"
          >
            {isPending ? "Saving…" : "Add Menu Item"}
          </Button>
        </div>
      </div>
    </div>
  );
}
