"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { FaWeightScale } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { useMenuDetail } from "@/hooks/services/menu/useMenuDetail";


export default function MenuDetailPage() {
  const { id } = useParams<{ id: string }>();

  const {
    data: menu,
    isLoading,
    isError,
  } = useMenuDetail(id);

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Loading menu…
        </p>
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError || !menu) {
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
      <div className="max-w-2xl mx-auto rounded-2xl space-y-2 bg-gray-100 p-4">

        {/* ================= IMAGE ================= */}
        {/* ================= IMAGE ================= */}
        <div className="bg-card rounded-2xl overflow-hidden border border-white/20 shadow-lg">
          <div className="relative w-full h-[300px] md:h-[400px]">
            <Image
              src={menu.image?.url || "/demoMenu.png"}
              alt={menu.name}
              fill
              unoptimized
              className="object-contain"
              priority
            />
          </div>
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
