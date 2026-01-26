"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { useAddCategory } from "@/hooks/admin/menu/useAddCategory";

export default function AddCategoryPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [imageBase64, setImageBase64] = useState<string | null>(null);

  const { mutate: addCategory, isPending } = useAddCategory();

  /* ---------------- IMAGE HANDLER ---------------- */
  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () =>
      setImageBase64(reader.result as string);
    reader.readAsDataURL(file);
  }

  /* ---------------- SUBMIT ---------------- */
  function handleSubmit() {
    if (!name.trim()) return;

    addCategory(
      {
        name: name.trim(),
        image: imageBase64,
      },
      {
        onSuccess: () => {
          setName("");
          setImageBase64(null);
          router.back();
        },
      }
    );
  }

  return (
    <div
      className="p-4 sm:p-6 max-w-lg mx-auto space-y-4
        bg-card border border-border rounded-2xl shadow-sm"
    >
      <GoToBackButton />

      <h2 className="text-lg sm:text-xl font-semibold text-foreground">
        Add Category
      </h2>

      {/* NAME */}
      <Input
        placeholder="Category Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* IMAGE INPUT */}
      <Input
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      {/* IMAGE PREVIEW */}
      {imageBase64 && (
        <div className="relative w-full max-w-xs">
          <Image
            src={imageBase64}
            alt="Category Preview"
            width={400}
            height={200}
            className="w-full h-40 object-cover rounded-lg
              border border-border"
          />

          <button
            type="button"
            onClick={() => setImageBase64(null)}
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
        onClick={handleSubmit}
        disabled={isPending}
        className="w-full sm:w-auto"
      >
        {isPending ? "Creating..." : "Create Category"}
      </Button>
    </div>
  );
}
