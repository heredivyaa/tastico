"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import axios from "axios";
import { FaWeightScale } from "react-icons/fa6";
import { Button } from "@/components/ui/button";

export default function MenuDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [menu, setMenu] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function loadMenu() {
      try {
        const res = await axios.get(`/api/services/menus/${id}`);
        setMenu(res.data);
      } catch (err) {
        console.error("Menu load error", err);
      } finally {
        setLoading(false);
      }
    }

    loadMenu();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Loading menu…
        </p>
      </div>
    );
  }

  if (!menu) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Menu not found
        </p>
      </div>
    );
  }

  return (
    <section className="bg-primary py-4">
      <div className="max-w-4xl mx-auto rounded-2xl space-y-10 bg-gray-100 p-4">

        {/* ================= IMAGE ================= */}
        <div className="bg-card rounded-2xl overflow-hidden border border-white/20 shadow-lg">
          <Image
            src={menu.image?.url || "/placeholder.png"}
            alt={menu.name}
            width={800}
            height={300}
            unoptimized
            className="w-full object-cover"
          />
        </div>

        {/* ================= INFO ================= */}
        <div className="bg-card text-card-foreground rounded-2xl p-6 border border-white/20 shadow-sm space-y-4">
          <div>
            <h1 className="text-3xl font-bold">{menu.name}</h1>
            <p className="text-muted-foreground">
              {menu.category?.name} • {menu.cuisine?.name}
            </p>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-xl font-semibold text-primary">
              ₹{menu.price}
            </p>
            {menu.weight && (
              <p className="flex items-center gap-2 text-muted-foreground font-medium">
                <FaWeightScale />
                {menu.weight} gm
              </p>
            )}
          </div>

          {menu.description && (
            <p className="text-muted-foreground leading-relaxed">
              {menu.description}
            </p>
          )}
        </div>

        {/* ================= CTA ================= */}
        <div className="flex justify-end">
          <Button variant="primary" size="lg">
            Book This Menu
          </Button>
        </div>

      </div>
    </section>
  );
}
