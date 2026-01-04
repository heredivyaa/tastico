"use client";

import Image from "next/image";
import Link from "next/link";
import { Spinner } from "@/components/ui/spinner";

import { useHeroSlides } from "@/hooks/admin/hero-slide/useHeroSlides";
import { useDeleteHeroSlide } from "@/hooks/admin/hero-slide/useDeleteHeroSlide";
import { useToggleHeroSlide } from "@/hooks/admin/hero-slide/useToggleHeroSlide";

export default function HeroSlideAdminPage() {
  const {
    data: slides = [],
    isLoading,
    isError,
  } = useHeroSlides();

  const deleteMutation = useDeleteHeroSlide();
  const toggleMutation = useToggleHeroSlide();

  if (isLoading) {
    return (
      <div className="flex justify-center mt-20">
        <Spinner size={40} />
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load hero slides
      </p>
    );
  } 

  return (
    <div className="space-y-6 sm:mx-20  p-4 rounded-xl ">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">
          Hero Slides
        </h1>

        <Link
          href="/admin/hero-slide/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          + Add Slide
        </Link>
      </div>

      {/* LIST */}
      <div className="grid md:grid-cols-2 gap-6">
        {slides.length === 0 ? (
          <p className="text-gray-500">
            No hero slides found
          </p>
        ) : (
          slides.map((s: any) => (
            <div
              key={s.id}
              className="border rounded-lg p-4 space-y-3 bg-white"
            >
              <Image
                src={s.image.url}
                alt={s.title}
                width={600}
                height={300}
                className="rounded-md"
              />

              <h3 className="font-semibold">
                {s.title}
              </h3>

              <p className="text-sm text-gray-600">
                {s.subtitle || "—"}
              </p>

              <div className="flex gap-4 items-center">
                <Link
                  href={`/admin/hero-slide/update/${s.id}`}
                  className="text-blue-600"
                >
                  Edit
                </Link>

                <button
                  onClick={() => {
                    if (confirm("Delete this slide?")) {
                      deleteMutation.mutate(s.id);
                    }
                  }}
                  className="text-red-600"
                >
                  Delete
                </button>

                <button
                  disabled={toggleMutation.isPending}
                  onClick={() =>
                    toggleMutation.mutate({
                      id: s.id,
                      isActive: !s.isActive,
                    })
                  }
                  className="text-sm text-gray-700"
                >
                  {s.isActive ? "Disable" : "Enable"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
