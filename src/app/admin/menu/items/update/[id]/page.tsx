"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { X } from "lucide-react";
import { toast } from "react-toastify";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select";

import GoToBackButton from "@/components/shared/GoToBackButton";

import {
  useMenuItem,
  useUpdateMenuItem,
} from "@/hooks/admin/menu/useMenuItem";
import { useCategories, useCuisines } from "@/hooks/menu";

/* ================= PAGE ================= */

export default function EditMenuItemPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data: item, isLoading, isError } = useMenuItem(id);
  const { data: cuisineData, isLoading: cuisineLoading } = useCuisines();
  const { data: categoryData, isLoading: categoryLoading } = useCategories();

  const cuisines = cuisineData?.cuisines ?? [];
  const categories = categoryData?.categories ?? [];

  const updateMutation = useUpdateMenuItem();

  const [form, setForm] = useState({
    name: "",
    price: "",
    weight: "",
    description: "",
    categoryId: "",
    cuisineId: "",
    image: null as string | null,
    isVeg: true,
  });

  /* ================= SET FORM ================= */

  useEffect(() => {
    if (item) {
      setForm({
        name: item.name,
        price: item.price,
        weight: item.weight ?? "",
        description: item.description || "",
        categoryId: item.categoryId,
        cuisineId: item.cuisineId,
        image: item.image?.url || null,
        isVeg: item.isVeg,
      });
    }
  }, [item]);

  /* ================= IMAGE ================= */

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () =>
      setForm((prev) => ({
        ...prev,
        image: reader.result as string,
      }));
    reader.readAsDataURL(file);
  }

  /* ================= UPDATE ================= */

  function handleUpdate() {
    if (
      !form.name.trim() ||
      !form.price ||
      !form.categoryId ||
      !form.cuisineId
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    updateMutation.mutate(
      {
        id,
        data: {
          ...form,
          price: Number(form.price),
          weight: form.weight === "" ? null : Number(form.weight),
        },
      },
      {
        onSuccess: () => {
          toast.success("Menu item updated successfully");
          router.back();
        },
      }
    );
  }

  /* ================= STATES ================= */

  if (isLoading || cuisineLoading || categoryLoading) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        Loading menu item…
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 text-error-500">
        Failed to load menu item
      </div>
    );
  }

  /* ================= UI ================= */

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto">
      <div
        className="space-y-4 bg-card border border-border
          rounded-2xl shadow-sm p-6"
      >
        <GoToBackButton />

        <h2 className="text-lg sm:text-xl font-semibold text-foreground">
          Edit Menu Item
        </h2>

        {/* NAME */}
        <Input
          placeholder="Name *"
          value={form.name}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, name: e.target.value }))
          }
        />

        {/* PRICE + WEIGHT */}
        <div className="grid grid-cols-2 gap-4">
          <Input
            type="number"
            placeholder="Price *"
            value={form.price}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, price: e.target.value }))
            }
          />
          <Input
            type="number"
            placeholder="Weight (grams)"
            value={form.weight}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, weight: e.target.value }))
            }
          />
        </div>

        {/* DESCRIPTION */}
        <Textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              description: e.target.value,
            }))
          }
        />

        {/* CATEGORY */}
        <Select
          value={form.categoryId}
          onValueChange={(v) =>
            setForm((prev) => ({ ...prev, categoryId: v }))
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select Category *" />
          </SelectTrigger>
          <SelectContent className="bg-primary-foreground">
            {categories.map((cat: any) => (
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
            setForm((prev) => ({ ...prev, cuisineId: v }))
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select Cuisine *" />
          </SelectTrigger>
          <SelectContent className="bg-primary-foreground">
            {cuisines.map((cui: any) => (
              <SelectItem key={cui.id} value={cui.id}>
                {cui.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* VEG / NON-VEG */}
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">
            Food Type *
          </p>

          <div className="flex gap-6">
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
        <Input type="file" accept="image/*" onChange={handleImageChange} />

        {form.image && (
          <div className="relative w-full max-w-xs">
            <img
              src={form.image}
              alt="Preview"
              className="w-full h-40 object-cover rounded-lg
                border border-border"
            />
            <button
              onClick={() =>
                setForm((prev) => ({ ...prev, image: null }))
              }
              className="absolute top-2 right-2
                bg-black/70 text-white rounded-full p-1"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* ACTION */}
        <Button
          onClick={handleUpdate}
          disabled={updateMutation.isPending}
          className="w-full"
        >
          {updateMutation.isPending ? "Updating…" : "Update Item"}
        </Button>
      </div>
    </div>
  );
}
