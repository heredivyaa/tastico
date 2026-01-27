"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "react-toastify";

import { useAddHeroSlide } from "@/hooks/admin/hero-slide/useAddHeroSlide";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AddHeroSlidePage() {
  const router = useRouter();
  const addSlideMutation = useAddHeroSlide();

  const [preview, setPreview] = useState<string | null>(null);

  /* ================= SUBMIT ================= */
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    addSlideMutation.mutate(formData, {
      onSuccess: () => {
        toast.success("Hero slide created successfully");
        router.push("/admin/hero-slide");
      },
    });
  }

  /* ================= UI ================= */
  return (
    <div className="flex justify-center px-4 py-6">
      <form
        onSubmit={submit}
        className="
          w-full max-w-xl
          bg-card border border-border
          rounded-2xl p-6 space-y-6
        "
      >
        {/* ================= HEADER ================= */}
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Add Hero Slide
          </h1>
          <p className="text-sm text-muted-foreground">
            Upload a new slide for the homepage banner
          </p>
        </div>

        {/* ================= TITLE ================= */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-muted-foreground">
            Title
          </label>
          <Input
            name="title"
            required
            placeholder="Enter slide title"
          />
        </div>

        {/* ================= SUBTITLE ================= */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-muted-foreground">
            Subtitle
          </label>
          <Input
            name="subtitle"
            placeholder="Optional subtitle"
          />
        </div>

        {/* ================= IMAGE ================= */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">
            Slide Image
          </label>

          <Input
            type="file"
            name="image"
            accept="image/*"
            required
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setPreview(URL.createObjectURL(file));
              }
            }}
          />

          {preview && (
            <div className="overflow-hidden rounded-xl border border-border">
              <Image
                src={preview}
                alt="Preview"
                width={800}
                height={400}
                className="w-full h-40 object-cover"
              />
            </div>
          )}
        </div>

        {/* ================= ERROR ================= */}
        {addSlideMutation.isError && (
          <p className="text-sm text-error-500">
            Failed to create hero slide
          </p>
        )}

        {/* ================= ACTIONS ================= */}
        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={addSlideMutation.isPending}
          >
            {addSlideMutation.isPending
              ? "Saving..."
              : "Create Slide"}
          </Button>
        </div>
      </form>
    </div>
  );
}
