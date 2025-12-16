"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";

export default function HeroSlideAdminPage() {
  const [slides, setSlides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadSlides() {
    const res = await axios.get("/api/admin/hero-slide/list");
    setSlides(res.data.slides);
    setLoading(false);
  }

  useEffect(() => {
    loadSlides();
  }, []);

  async function deleteSlide(id: string) {
    if (!confirm("Delete this slide?")) return;
    await axios.delete(`/api/admin/hero-slide/delete/${id}`);
    loadSlides();
  }

  async function toggleActive(id: string, isActive: boolean) {
    await axios.put(`/api/admin/hero-slide/update/${id}`, {
      isActive: !isActive,
    });
    loadSlides();
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="space-y-6 sm:mx-20 bg-white">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Hero Slides</h1>
        <Link href="/admin/hero-slide/add" className="btn-primary">
          + Add Slide
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {slides.map((s) => (
          <div key={s.id} className="border rounded-lg p-4 space-y-3">
            <Image
              src={s.image.url}
              alt={s.title}
              width={600}
              height={300}
              className="rounded-md"
            />

            <h3 className="font-semibold">{s.title}</h3>
            <p className="text-sm text-gray-600">{s.subtitle}</p>

            <div className="flex gap-3">
              <Link
                href={`/admin/hero-slide/update/${s.id}`}
                className="text-blue-600"
              >
                Edit
              </Link>

              <button
                onClick={() => deleteSlide(s.id)}
                className="text-red-600"
              >
                Delete
              </button>

              <button
                onClick={() => toggleActive(s.id, s.isActive)}
                className="text-sm"
              >
                {s.isActive ? "Disable" : "Enable"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
