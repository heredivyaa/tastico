"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { categoryService } from "@/services/category.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import { X } from "lucide-react";
import GoToBackButton from "@/components/shared/GoToBackButton";

export default function AddCategoryPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  /* ---------------- IMAGE HANDLER ---------------- */
  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image size must be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () =>
      setImageBase64(reader.result as string);
    reader.readAsDataURL(file);
  }

  /* ---------------- SUBMIT ---------------- */
  async function handleSubmit() {
    if (!name.trim()) {
      toast.error("Category name is required");
      return;
    }

    try {
      setLoading(true);

      await categoryService.add({
        name: name.trim(),
        image: imageBase64,
      });
      setName('');
      setImageBase64(null);
      toast.success("Category added successfully");
    } catch (error) {
      toast.error("Failed to add category");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto bg-white rounded-2xl shadow space-y-4">
      <GoToBackButton/>
      <h2 className="text-lg sm:text-xl font-semibold">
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
            className="w-full h-40 object-cover rounded-lg border"
          />

          {/* REMOVE IMAGE */}
          <button
            type="button"
            onClick={() => setImageBase64(null)}
            className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1 hover:bg-black"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* ACTION */}
      <Button
        className="w-full sm:w-auto"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Creating..." : "Create Category"}
      </Button>
    </div>
  );
}
