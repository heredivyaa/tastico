"use client";

import React from "react";
import { menuTypes, MenuCard } from "@/data/home-data";

export default function MenuSection() {
  return (
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-6 space-y-12">

        {/* HEADING */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary-foreground uppercase tracking-wide">
            Diverse Culinary Menus
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Explore curated menus crafted by our professional chefs —
            perfect for every occasion and taste.
          </p>
        </div>

        {/* AUTO SLIDER */}
        <div className="relative overflow-hidden">
          <div className="flex gap-6 slider-track">
            {menuTypes.map((menu, index) => (
              <MenuCard key={index} menu={menu} />
            ))}

            {/* Duplicate for seamless loop */}
            {menuTypes.map((menu, index) => (
              <MenuCard key={`dup-${index}`} menu={menu} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
    