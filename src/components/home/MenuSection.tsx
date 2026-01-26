"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";

import { useCategories } from "@/hooks/menu";
import { Spinner } from "@/components/ui/spinner";

type Category = {
  id: string;
  name: string;
  image?: {
    url: string;
  } | null;
};

export default function MenuSection() {
  const { data, isLoading } = useCategories();
  const categories: Category[] = data?.categories ?? [];

  const shouldLoop = categories.length >= 6;

  if (isLoading) {
    return (
      <section className="bg-background py-24 flex justify-center">
        <Spinner size={48} className="text-primary" />
      </section>
    );
  }

  if (!categories.length) return null;

  return (
    <section className="bg-background py-24 relative border-t border-border">
      {/* ================= HEADING ================= */}
      <div className="text-center space-y-4 mb-12 px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold text-foreground uppercase tracking-wide">
          Diverse Culinary Menus
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore curated menus crafted by our professional chefs —
          perfect for every occasion and taste.
        </p>
      </div>

      {/* ================= SWIPER ================= */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={40}
          loop={shouldLoop}
          autoplay={{
            delay: shouldLoop ? 0 : 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={shouldLoop ? 5000 : 500}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          }}
          className="menu-swiper !overflow-visible pt-10 pb-10"
        >
          {categories.map((menu) => (
            <SwiperSlide key={menu.id} className="!overflow-visible">
              <MenuCard menu={menu} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

function MenuCard({ menu }: { menu: Category }) {
  const imageUrl = menu.image?.url || "/menu-placeholder.jpg";
  const slug = menu.name.replace(/\s+/g, "-").toLowerCase();

  return (
    <Link href={`/services/menus?categoryId=${menu.id}`} className="group block text-center">
      <div className="relative mx-auto mb-8 w-36 h-36 md:w-48 md:h-48 mt-10">
        
        {/* Decorative Ring */}
        <div
          className="
            absolute -inset-4 rounded-full
            border-2 border-dashed border-primary/40
            group-hover:border-primary
            group-hover:rotate-90
            transition-all duration-1000
            z-0
          "
        />

        {/* Image */}
        <div
          className="
            relative w-full h-full rounded-full overflow-hidden
            border-4 border-border
            group-hover:border-primary
            transition-colors duration-500
            shadow-2xl z-10
          "
        >
          <Image
            src={imageUrl}
            alt={menu.name}
            fill
            sizes="(max-width: 768px) 144px, 192px"
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>
      </div>

      {/* Labels */}
      <div className="space-y-1">
        <p
          className="
            text-[10px] md:text-xs font-black uppercase tracking-[0.2em]
            text-muted-foreground
            group-hover:text-primary
            transition-all
          "
        >
          Explore
        </p>

        <p className="text-lg md:text-xl font-bold text-foreground tracking-tight">
          {menu.name}
        </p>
      </div>
    </Link>
  );
}
