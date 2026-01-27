"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";

import { eventService } from "@/services/event.service";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";

export default function AddEventPage() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);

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
      setForm((prev) => ({ ...prev, image: reader.result as string }));
    reader.readAsDataURL(file);
  }

  /* ================= SUBMIT ================= */
  async function handleSubmit() {
    if (!form.name.trim() || !form.price) {
      toast.error("Event name and price are required");
      return;
    }

    try {
      setLoading(true);

      await eventService.add({
        name: form.name.trim(),
        price: Number(form.price),
        description: form.description || null,
        image: form.image || null,
      });

      toast.success("Event created successfully");

      setForm({
        name: "",
        price: "",
        description: "",
        image: "",
      });
    } catch (err: any) {
      toast.error(
        err?.response?.data?.error || "Failed to create event"
      );
    } finally {
      setLoading(false);
    }
  }

  /* ================= UI ================= */
  return (
    <div className="flex justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
        <GoToBackButton />

        <h2 className="text-xl font-semibold text-foreground">
          Add Event
        </h2>

        {/* EVENT NAME */}
        <Input
          placeholder="Event Name *"
          value={form.name}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, name: e.target.value }))
          }
        />

        {/* PRICE */}
        <Input
          type="number"
          placeholder="Base Price *"
          value={form.price}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, price: e.target.value }))
          }
        />

        {/* DESCRIPTION */}
        <Textarea
          placeholder="Event Description (optional)"
          value={form.description}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              description: e.target.value,
            }))
          }
        />

        {/* IMAGE */}
        <Input type="file" accept="image/*" onChange={handleImageChange} />

        {/* IMAGE PREVIEW */}
        {form.image && (
          <div className="relative w-fit">
            <Image
              src={form.image}
              alt="Event preview"
              width={140}
              height={90}
              className="rounded-lg border object-cover"
            />

            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({ ...prev, image: "" }))
              }
              className="absolute -top-2 -right-2 bg-black/70 text-white rounded-full p-1 hover:bg-black"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* ACTION */}
        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full"
        >
          {loading ? "Creating..." : "Add Event"}
        </Button>
      </div>
    </div>
  );
}
