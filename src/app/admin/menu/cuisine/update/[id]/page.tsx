"use client";

import { useEffect, useState } from "react";
import { cuisineService } from "@/services/cuisine.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";

export default function EditCuisinePage() {
  const { id }: any = useParams();
  const [form, setForm] = useState({ name: "", image: "" });

  useEffect(() => {
    async function load() {
      const res = await cuisineService.get(id);
      setForm({
        name: res.data.cuisine.name,
        image: res.data.cuisine.image?.url || "",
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
    await cuisineService.update(id, form);
    alert("Cuisine updated!");
  }

  return (
    <div className="p-6 max-w-lg">
      <h2 className="text-xl font-semibold mb-4">Edit Cuisine</h2>

      <Input
        className="mb-4"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <Input type="file" accept="image/*" className="mb-4" onChange={handleImage} />

      {form.image && (
        <img src={form.image} className="w-28 h-20 object-cover rounded border mb-4" />
      )}

      <Button onClick={handleUpdate}>Update Cuisine</Button>
    </div>
  );
}
