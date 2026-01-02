"use client";

import React from "react";
import Image from "next/image";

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

  // ---------------- LOADING ----------------
  if (isLoading) {
    return (
      <section className="bg-primary py-24 flex justify-center">
        <Spinner size={48} />
      </section>
    );
  }

  // ---------------- EMPTY ----------------
  if (!categories.length) return null;

  return (
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-1 ms:px-6 space-y-12">

        {/* ================= HEADING ================= */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary-foreground uppercase tracking-wide">
            Diverse Culinary Menus
          </h2>

          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Explore curated menus crafted by our professional chefs —
            perfect for every occasion and taste.
          </p>
        </div>

        {/* ================= SWIPER ================= */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          loop
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={4000}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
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

/* =====================================================
   MENU CARD
===================================================== */

function MenuCard({ menu }: { menu: Category }) {
  const imageUrl = menu.image?.url || "/menu-placeholder.jpg";

  return (
    <a
      href={`/menu/${menu.name.replace(/\s/g, "-").toLowerCase()}`}
      className="block group"
    >
      <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 transition-transform duration-300 group-hover:scale-[1.05]">
        {/* IMAGE */}
        <div className="relative h-40 w-full">
          <Image
            src={imageUrl}
            alt={menu.name}
            fill
            sizes="(max-width: 640px) 100vw,
           (max-width: 1024px) 50vw,
           25vw"
            className="object-cover"
          />
        </div>


        {/* TITLE */}
        <div className="p-4 text-center">
          <p className="text-lg font-bold text-gray-800">
            {menu.name}
          </p>
        </div>
      </div>
    </a>
  );
}
