"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { eventService } from "@/services/event.service";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "next/navigation";

export default function UpdateEventPage() {
  const { id }: any = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  // -----------------------
  // LOAD EVENT
  // -----------------------
  useEffect(() => {
    async function loadEvent() {
      try {
        const res = await eventService.get(id);
        const ev = res.data.eventType; // ✅ FIXED

        setForm({
          name: ev.name || "",
          price: String(ev.price),
          description: ev.description || "",
          image: ev.image?.url || "",
        });
      } catch (err) {
        alert("Failed to load event");
      } finally {
        setLoading(false);
      }
    }

    if (id) loadEvent();
  }, [id]);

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
  // UPDATE
  // -----------------------
  async function handleUpdate() {
    if (!form.name || !form.price) {
      alert("Event name and price are required");
      return;
    }

    try {
      setSaving(true);

      await eventService.update(id, {
        name: form.name.trim(),
        price: Number(form.price),
        description: form.description || null, // ✅ INCLUDED
        image: form.image || null,
      });

      alert("Event updated successfully!");
      router.push("/admin/event"); // optional redirect
    } catch (err: any) {
      alert(err?.response?.data?.error || "Failed to update event");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="p-6 text-gray-500 animate-pulse">
        Loading event...
      </div>
    );
  }

  return (
    <div className="p-6 max-w-lg">
      <h2 className="text-xl font-semibold mb-4">Update Event</h2>

      {/* Name */}
      <Input
        className="mb-4"
        placeholder="Event Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      {/* Price */}
      <Input
        type="number"
        className="mb-4"
        placeholder="Base Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      {/* Description */}
      <Textarea
        className="mb-4"
        placeholder="Event Description"
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      {/* Image */}
      <Input
        type="file"
        accept="image/*"
        className="mb-4"
        onChange={handleImageChange}
      />

      {/* Preview */}
      {form.image && (
        <Image
          src={form.image}
          alt="Event preview"
          width={112}
          height={80}
          className="object-cover rounded border mb-4"
        />
      )}

      <Button onClick={handleUpdate} disabled={saving}>
        {saving ? "Updating..." : "Update Event"}
      </Button>
    </div>
  );
}
