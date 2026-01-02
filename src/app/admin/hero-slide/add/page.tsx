"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { useAddHeroSlide } from "@/hooks/admin/hero-slide/useAddHeroSlide";
import { toast } from "react-toastify";

export default function AddHeroSlidePage() {
  const router = useRouter();

  const [preview, setPreview] = useState<string | null>(null);

  const addSlideMutation = useAddHeroSlide();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    addSlideMutation.mutate(formData, {
      onSuccess: () => {
        toast.success("Hero slide created successfully");
        router.push("/admin/hero-slide");
      },
    });
  }

  return (
    <div className=" flex items-center justify-center p-2 mt-10">
      <form
        onSubmit={submit}
        className="w-full max-w-xl bg-white rounded-xl shadow-lg p-6 space-y-5"
      >
        {/* HEADER */}
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Add Hero Slide
          </h1>
          <p className="text-sm text-gray-500">
            Upload a new slide for homepage banner
          </p>
        </div>

        {/* TITLE */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            name="title"
            required
            placeholder="Enter slide title"
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* SUBTITLE */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Subtitle
          </label>
          <input
            name="subtitle"
            placeholder="Optional subtitle"
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* IMAGE */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Slide Image
          </label>

          <input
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
            className="block w-full text-sm text-gray-600"
          />

          {preview && (
            <div className="mt-3 border rounded-lg overflow-hidden">
              <Image
                src={preview}
                alt="Preview"
                width={600}
                height={300}
                className="object-cover w-full h-40"
              />
            </div>
          )}
        </div>

        {/* ERROR */}
        {addSlideMutation.isError && (
          <p className="text-sm text-red-600">
            Failed to create hero slide
          </p>
        )}

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 rounded border text-gray-600 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={addSlideMutation.isPending}
            className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {addSlideMutation.isPending ? "Saving..." : "Create Slide"}
          </button>
        </div>
      </form>
    </div>
  );
}
