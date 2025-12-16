"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function AddHeroSlidePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function submit(e: any) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    await axios.post("/api/admin/hero-slide/add", formData);

    router.push("/admin/hero-slide");
  }

  return (
    <form onSubmit={submit} className="max-w-xl space-y-4 bg-white">
      <h1 className="text-2xl font-bold">Add Hero Slide</h1>

      <input
        name="title"
        placeholder="Title"
        required
        className="input"
      />

      <input
        name="subtitle"
        placeholder="Subtitle"
        className="input"
      />

      <input
        type="file"
        name="image"
        accept="image/*"
        required
      />

      <button className="btn-primary" disabled={loading}>
        {loading ? "Saving..." : "Create Slide"}
      </button>
    </form>
  );
}
