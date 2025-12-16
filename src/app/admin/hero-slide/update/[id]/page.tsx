"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

export default function UpdateHeroSlidePage() {
  const { id } = useParams();
  const router = useRouter();

  const [slide, setSlide] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/admin/hero-slide/list").then((res) => {
      const s = res.data.slides.find((x: any) => x.id === id);
      setSlide(s);
      setLoading(false);
    });
  }, [id]);

  async function submit(e: any) {
    e.preventDefault();

    const formData = new FormData(e.target);
    formData.append("isActive", slide.isActive);

    await axios.put(`/api/admin/hero-slide/update/${id}`, formData);
    router.push("/admin/hero-slide");
  }

  if (loading) return <p>Loading...</p>;

  return (
    <form onSubmit={submit} className="max-w-xl space-y-4">
      <h1 className="text-2xl font-bold">Update Hero Slide</h1>

      <Image
        src={slide.image.url}
        alt=""
        width={600}
        height={300}
        className="rounded-md"
      />

      <input
        name="title"
        defaultValue={slide.title}
        className="input"
      />

      <input
        name="subtitle"
        defaultValue={slide.subtitle || ""}
        className="input"
      />

      <input type="file" name="image" accept="image/*" />

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={slide.isActive}
          onChange={(e) =>
            setSlide({ ...slide, isActive: e.target.checked })
          }
        />
        Active
      </label>

      <button className="btn-primary">
        Update Slide
      </button>
    </form>
  );
}
