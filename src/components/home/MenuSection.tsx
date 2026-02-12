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
    <section className="bg-background py-24 relative border-t border-border overflow-hidden animate-on-scroll">
      {/* Animated background gradients */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full animate-float" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full animate-float" style={{ animationDelay: '3s' }} />
      
      {/* Enhanced HEADING with decorative elements */}
      <div className="text-center space-y-4 mb-12 px-6 relative z-10">
        <div className="inline-flex items-center justify-center gap-3 mb-2">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/70">Premium Selection</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
        </div>
        <h2 className="relative text-4xl md:text-5xl font-extrabold text-foreground uppercase tracking-wide inline-block">
          <span className="gradient-text-shine">WORLD CUISINES</span>
          <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent blur-sm" />
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Explore curated menus crafted by our professional chefs —
          perfect for every occasion and taste.
        </p>
      </div>

      {/* ================= SWIPER (MATCHES CITIES WIDTH) ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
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
          className="pt-10 pb-10"
        >
          {categories.map((menu) => (
            <SwiperSlide key={menu.id}>
              <MenuCard menu={menu} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

/* ================= CARD ================= */

function MenuCard({ menu }: { menu: Category }) {
  const imageUrl = menu.image?.url || "/menu-placeholder.jpg";

  return (
    <Link
      href={`/services/menus?categoryId=${menu.id}`}
      className="group block text-center card-interactive"
    >
      <div className="relative mx-auto mb-8 w-36 h-36 md:w-48 md:h-48 mt-10">
        {/* Enhanced Decorative Ring with glow */}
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
        
        {/* Glow effect on hover */}
        <div className="absolute -inset-6 bg-primary/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

        {/* Enhanced Image with gradient border */}
        <div
          className="
            relative w-full h-full rounded-full overflow-hidden
            border-4 border-border
            group-hover:border-primary
            group-hover:shadow-2xl
            group-hover:shadow-primary/30
            transition-all duration-500
            z-10
          "
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />
          <Image
            src={imageUrl}
            alt={menu.name}
            fill
            sizes="(max-width: 768px) 144px, 192px"
            className="object-cover group-hover:scale-110 transition-transform duration-700 relative z-10"
          />
        </div>
      </div>

      {/* Enhanced Labels */}
      <div className="space-y-1">
        <p
          className="
            text-[10px] md:text-xs font-black uppercase tracking-[0.2em]
            text-muted-foreground
            group-hover:text-primary
            transition-all duration-300
          "
        >
          Explore
        </p>

        <p className="text-lg md:text-xl font-bold text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
          {menu.name}
        </p>
      </div>
    </Link>
  );
}
