"use client";

import { useState } from "react";
import Image from "next/image";
import { eventService } from "@/services/event.service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function AddEventPage() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);

  // -----------------------
  // IMAGE → BASE64
  // -----------------------
  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () =>
      setForm((prev) => ({ ...prev, image: reader.result as string }));
    reader.readAsDataURL(file);
  }

  // -----------------------
  // SUBMIT
  // -----------------------
  async function handleSubmit() {
    if (!form.name || !form.price) {
      alert("Event name and price are required");
      return;
    }

    try {
      setLoading(true);

      await eventService.add({
        name: form.name.trim(),
        price: Number(form.price),
        description: form.description || null, // ✅ ADDED
        image: form.image || null,
      });

      alert("Event created successfully!");

      setForm({
        name: "",
        price: "",
        description: "",
        image: "",
      });
    } catch (err: any) {
      alert(err?.response?.data?.error || "Failed to create event");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className=" flex items-center justify-center ">
      <div className="p-6 max-w-lg bg-white rounded-2xl ">
      <Button className="px-2 font-bold">{`<-Back`}</Button>
        <h2 className="text-xl font-semibold mb-4">Add Event</h2>

        {/* Event Name */}
        <Input
          placeholder="Event Name"
          className="mb-4"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        {/* Price */}
        <Input
          placeholder="Base Price"
          type="number"
          className="mb-4"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        {/* Description */}
        <Textarea
          placeholder="Event Description (optional)"
          className="mb-4"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        {/* Image Upload */}
        <Input
          type="file"
          accept="image/*"
          className="mb-4"
          onChange={handleImageChange}
        />

        {/* Image Preview */}
        {form.image && (
          <Image
            src={form.image}
            alt="Event preview"
            width={112}
            height={80}
            className="rounded object-cover border mb-4"
          />
        )}

        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? "Creating..." : "Add Event"}
        </Button>
      </div>
    </div>
  );
}
