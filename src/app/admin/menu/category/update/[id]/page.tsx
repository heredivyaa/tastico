"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import GoToBackButton from "@/components/shared/GoToBackButton";

import {
  useCategory,
  useUpdateCategory,
} from "@/hooks/admin/menu/useCategory";

export default function EditCategoryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data, isLoading, isError } = useCategory(id);
  const updateCategory = useUpdateCategory();

  const [form, setForm] = useState<{
    name: string;
    image: string | null;
  }>({
    name: "",
    image: null,
  });

  /* ---------------- SET FORM ---------------- */
  useEffect(() => {
    if (data) {
      setForm({
        name: data.name,
        image: data.image?.url || null,
      });
    }
  }, [data]);

  /* ---------------- IMAGE ---------------- */
  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) return;

    const reader = new FileReader();
    reader.onloadend = () =>
      setForm((prev) => ({
        ...prev,
        image: reader.result as string,
      }));
    reader.readAsDataURL(file);
  }

  /* ---------------- UPDATE ---------------- */
  function handleUpdate() {
    if (!form.name.trim()) return;

    const payload = { ...form };
    if (payload.image && !payload.image.startsWith("data:image")) {
      delete (payload as any).image;
    }

    updateCategory.mutate(
      { id, data: payload },
      {
        onSuccess: () => {
          router.back();
        },
      }
    );
  }

  /* ---------------- STATES ---------------- */
  if (isLoading) {
    return (
      <div className="p-6 text-muted-foreground">
        Loading category…
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 text-error-500">
        Failed to load category
      </div>
    );
  }

  return (
    <div
      className="p-4 sm:p-6 max-w-lg mx-auto space-y-4
        bg-card border border-border rounded-2xl shadow-sm"
    >
      <GoToBackButton />

      <h2 className="text-lg sm:text-xl font-semibold text-foreground">
        Edit Category
      </h2>

      {/* NAME */}
      <Input
        placeholder="Category Name"
        value={form.name}
        onChange={(e) =>
          setForm((prev) => ({
            ...prev,
            name: e.target.value,
          }))
        }
      />

      {/* IMAGE INPUT */}
      <Input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      {/* IMAGE PREVIEW */}
      {form.image && (
        <div className="relative w-full max-w-xs">
          <img
            src={form.image}
            alt="Category Preview"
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

      {/* ACTION */}
      <Button
        onClick={handleUpdate}
        disabled={updateCategory.isPending}
        className="w-full sm:w-auto"
      >
        {updateCategory.isPending
          ? "Updating..."
          : "Update Category"}
      </Button>
    </div>
  );
}
