"use client";

import React, { useEffect, useState } from "react";
import { CityCard } from "@/data/home-data";
import { cityService } from "@/services/city.service";

export default function CitiesSection() {
  const [cities, setCities] = useState<any[]>([]);

  useEffect(() => {
    async function loadCities() {
      try {
        const res: any = await cityService.list();
        setCities(res?.data.cities || []); // ✅ FIXED
      } catch (error) {
        console.error("Failed to load cities", error);
      }
    }

    loadCities();
  }, []);

  if (!cities.length) return null;

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12 uppercase tracking-wide">
          Serving Major Cities
        </h2>

        <div className="relative overflow-hidden">
          <div className="flex gap-6 slider-track">
            {cities.map((city) => (
              <CityCard key={city.id} city={city} />
            ))}

            {/* duplicate for infinite loop */}
            {cities.map((city) => (
              <CityCard key={`dup-${city.id}`} city={city} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
