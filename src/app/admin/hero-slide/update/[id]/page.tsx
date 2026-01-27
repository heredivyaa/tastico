"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useUpdateHeroSlide } from "@/hooks/admin/hero-slide/useUpdateHeroSlide";
import { useHeroSlide } from "@/hooks/admin/hero-slide/useHeroSlide";
import GoToBackButton from "@/components/shared/GoToBackButton";

export default function UpdateHeroSlidePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data: slide, isLoading, isError } = useHeroSlide(id);
  const updateMutation = useUpdateHeroSlide(id);

  const [preview, setPreview] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(false);

  /* ================= SYNC ACTIVE STATE OFFER ================= */
  useEffect(() => {
    if (slide) {
      setIsActive(slide.isActive);
    }
  }, [slide]);

  /* ================= LOADING ================= */
  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-20">
        <Spinner size={40} />
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (isError || !slide) {
    return (
      <p className="text-center mt-10 text-error-500">
        Failed to load slide
      </p>
    );
  }

  /* ================= SUBMIT ================= */
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    formData.append("isActive", String(isActive));

    updateMutation.mutate(formData, {
      onSuccess: () => router.push("/admin/hero-slide"),
    });
  }

  /* ================= UI ================= */
  return (
    <div className="flex  justify-center px-4 py-6">
      <form
        onSubmit={submit}
        className="
        w-full max-w-2xl
        bg-card border border-border
        rounded-2xl p-6 space-y-2
        "
        >
        <GoToBackButton/>
        {/* ================= HEADER ================= */}
        <h1 className="text-2xl font-semibold text-foreground">
          Update Hero Slide
        </h1>

        {/* ================= IMAGE PREVIEW ================= */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">
            Current Image
          </label>

          <div className="overflow-hidden rounded-xl border border-border">
            <Image
              src={preview || slide.image.url}
              alt={slide.title}
              width={800}
              height={400}
              className="w-full h-64 object-cover"
            />
          </div>
        </div>

        {/* ================= TITLE ================= */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-muted-foreground">
            Title
          </label>
          <Input name="title" defaultValue={slide.title} required />
        </div>

        {/* ================= SUBTITLE ================= */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-muted-foreground">
            Subtitle
          </label>
          <Input
            name="subtitle"
            defaultValue={slide.subtitle || ""}
          />
        </div>

        {/* ================= IMAGE INPUT ================= */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-muted-foreground">
            Replace Image (optional)
          </label>
          <Input
            type="file"
            name="image"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setPreview(URL.createObjectURL(file));
              }
            }}
          />
        </div>

        {/* ================= ACTIVE TOGGLE ================= */}
        <label className="flex items-center gap-2 text-sm text-foreground">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
          />
          Active
        </label>

        {/* ================= ERROR ================= */}
        {updateMutation.isError && (
          <p className="text-sm text-error-500">
            Failed to update slide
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
            disabled={updateMutation.isPending}
          >
            {updateMutation.isPending
              ? "Updating..."
              : "Update Slide"}
          </Button>
        </div>
      </form>
    </div>
  );
}
