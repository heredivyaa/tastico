"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { categoryService } from "@/services/category.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";

export default function EditCategoryPage() {
  const { id }: any = useParams();
  const [form, setForm] = useState({ name: "", image: "" });
  const router = useRouter();

  useEffect(() => {
    async function load() {
      const res = await categoryService.get(id);
      setForm({
        name: res.data.category.name,
        image: res.data.category.image?.url || "",
      });
    }
    load();
  }, [id]);

  async function handleImage(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setForm({ ...form, image: reader.result as string });
    reader.readAsDataURL(file);
  }

  async function handleUpdate() {
    await categoryService.update(id, form);
    toast.success("Category added successfully");
    router.back()
  }

  return (
    <div className="p-6 max-w-lg">
      <h2 className="text-xl font-semibold mb-4">Edit Category</h2>

      <Input
        className="mb-4"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <Input type="file" accept="image/*" className="mb-4" onChange={handleImage} />

      {form.image && (
        <img src={form.image} className="w-28 h-20 object-cover mb-4 rounded border" />
      )}

      <Button onClick={handleUpdate}>Update Category</Button>
    </div>
  );
}
