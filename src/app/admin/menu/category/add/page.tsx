"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { categoryService } from "@/services/category.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AddCategoryPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [imageBase64, setImageBase64] = useState("");
  const [loading, setLoading] = useState(false);

  // -------------------
  // IMAGE HANDLER
  // -------------------
  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Optional size limit (2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => setImageBase64(reader.result as string);
    reader.readAsDataURL(file);
  }

  // -------------------
  // SUBMIT HANDLER
  // -------------------
  async function handleSubmit() {
    if (!name.trim()) {
      alert("Category name is required");
      return;
    }

    try {
      setLoading(true);

      await categoryService.add({
        name: name.trim(),
        image: imageBase64 || null,
      });

      alert("Category added successfully!");
      router.push("/admin/menu/category/list");
    } catch (error: any) {
      alert(error?.response?.data?.message || "Failed to add category");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 max-w-lg bg-amber-100 sm:mx-20">
      <h2 className="text-xl font-semibold mb-4">Add Category</h2>

      <Input
        placeholder="Category Name"
        className="mb-4"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Input
        type="file"
        className="mb-4"
        accept="image/*"
        onChange={handleImage}
      />

      {/* ✅ Next.js Image Preview */}
      {imageBase64 && (
        <div className="mb-4">
          <Image
            src={imageBase64}
            alt="Category preview"
            width={112}   // w-28
            height={80}   // h-20
            className="object-cover rounded border"
          />
        </div>
      )}

      <Button onClick={handleSubmit} disabled={loading}>
        {loading ? "Creating..." : "Create Category"}
      </Button>
    </div>
  );
}
