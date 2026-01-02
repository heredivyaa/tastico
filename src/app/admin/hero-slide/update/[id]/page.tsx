"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

import { Spinner } from "@/components/ui/spinner";
import { useUpdateHeroSlide } from "@/hooks/admin/hero-slide/useUpdateHeroSlide";
import { useHeroSlide } from "@/hooks/admin/hero-slide/useHeroSlide";

export default function UpdateHeroSlidePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data: slide, isLoading, isError } =
    useHeroSlide(id);

  const updateMutation = useUpdateHeroSlide(id);

  const [preview, setPreview] = useState<string | null>(null);
  const [isActive, setIsActive] = useState<boolean>(false);

  // ---------------- LOADING ----------------
  if (isLoading) {
    return (
      <div className="flex justify-center mt-20">
        <Spinner size={40} />
      </div>
    );
  }

  // ---------------- ERROR ----------------
  if (isError || !slide) {
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load slide
      </p>
    );
  }

  // Sync active state once
  if (isActive !== slide.isActive) {
    setIsActive(slide.isActive);
  }

  async function submit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    formData.append("isActive", String(isActive));

    updateMutation.mutate(formData, {
      onSuccess: () => {
        router.push("/admin/hero-slide");
      },
    });
  }

  return (
    <div className=" flex items-center justify-center p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6 space-y-5"
      >
        {/* HEADER */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Update Hero Slide
          </h1>
        </div>

        {/* CURRENT IMAGE */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Current Image
          </label>

          <div className="mt-2 border rounded-lg overflow-hidden">
            <Image
              src={preview || slide.image.url}
              alt={slide.title}
              width={700}
              height={400}
              className="object-cover"
            />
          </div>
        </div>

        {/* TITLE */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            name="title"
            defaultValue={slide.title}
            required
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* SUBTITLE */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Subtitle
          </label>
          <input
            name="subtitle"
            defaultValue={slide.subtitle || ""}
            className="w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* IMAGE */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Replace Image (optional)
          </label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setPreview(URL.createObjectURL(file));
              }
            }}
            className="block w-full text-sm"
          />
        </div>

        {/* ACTIVE */}
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) =>
              setIsActive(e.target.checked)
            }
          />
          Active
        </label>

        {/* ERROR */}
        {updateMutation.isError && (
          <p className="text-sm text-red-600">
            Failed to update slide
          </p>
        )}

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 rounded border text-gray-600"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="px-6 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
          >
            {updateMutation.isPending
              ? "Updating..."
              : "Update Slide"}
          </button>
        </div>
      </form>
    </div>
  );
}
