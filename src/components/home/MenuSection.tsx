"use client";

import React from "react";
import { menuTypes, MenuCard } from "@/data/home-data";

export default function MenuSection() {
    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-extrabold text-center mb-12 uppercase tracking-wide">
                    Diverse Culinary Menus
                </h2>

                {/* Auto Slider Wrapper */}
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
