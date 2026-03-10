"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { X } from "lucide-react";

import { eventService } from "@/services/event.service";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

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

  /* ================= LOAD EVENT ================= */
  useEffect(() => {
    async function loadEvent() {
      try {
        const res = await eventService.get(id);
        const ev = res.data.event;

        setForm({
          name: ev.name || "",
          price: String(ev.price),
          description: ev.description || "",
          image: ev.image?.url || "",
        });
      } catch {
        toast.error("Failed to load event");
      } finally {
        setLoading(false);
      }
    }

    if (id) loadEvent();
  }, [id]);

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

  /* ================= UPDATE ================= */
  async function handleUpdate() {
    if (!form.name.trim() || !form.price) {
      toast.error("Event name and price are required");
      return;
    }

    try {
      setSaving(true);

      await eventService.update(id, {
        name: form.name.trim(),
        price: Number(form.price),
        description: form.description || null,
        // Only send if it's a new Base64 string
        image:
          form.image && form.image.startsWith("data:image")
            ? form.image
            : undefined,
      });

      toast.success("Event updated successfully");
      router.push("/admin/event");
    } catch (err: any) {
      toast.error(
        err?.response?.data?.error || "Failed to update event"
      );
    } finally {
      setSaving(false);
    }
  }

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="flex justify-center py-20 text-muted-foreground">
        Loading event...
      </div>
    );
  }

  /* ================= UI ================= */
  return (
    <div className="flex justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
        <GoToBackButton />

        <h2 className="text-xl font-semibold text-foreground">
          Update Event
        </h2>

        {/* NAME */}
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
          onClick={handleUpdate}
          disabled={saving}
          className="w-full"
        >
          {saving ? "Updating..." : "Update Event"}
        </Button>
      </div>
    </div>
  );
}
