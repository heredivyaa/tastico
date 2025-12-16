"use client";

import { useEffect, useState } from "react";
import { cityService } from "@/services/city.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";

export default function EditCityPage() {
  const { id }: any = useParams();

  const [form, setForm] = useState({
    name: "",
    state: "",
    district: "",
    image: "",
  });

  useEffect(() => {
  async function loadCity() {
    const res = await cityService.get(id);
    setForm({
      name: res.data.city.name,
      state: res.data.city.state,
      district: res.data.city.district,
      image: res.data.city.image?.url || "",
    });
  }
  loadCity();
}, [id]);


  async function handleImageChange(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () =>
      setForm((prev) => ({ ...prev, image: reader.result as string }));
    reader.readAsDataURL(file);
  }

  const handleUpdate = async () => {
    await cityService.update(id, form);
    alert("City updated!");
  };

  return (
    <div className="p-6 max-w-lg">
      <h2 className="text-xl font-semibold mb-4">Edit City</h2>

      <Input
        className="mb-4"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <Input
        className="mb-4"
        value={form.state}
        onChange={(e) => setForm({ ...form, state: e.target.value })}
      />

      <Input
        className="mb-4"
        value={form.district}
        onChange={(e) => setForm({ ...form, district: e.target.value })}
      />

      <Input type="file" accept="image/*" className="mb-4" onChange={handleImageChange} />

      {form.image && (
        <img src={form.image} className="w-28 h-20 object-cover mb-4 rounded border" />
      )}

      <Button onClick={handleUpdate}>Update City</Button>
    </div>
  );
}
