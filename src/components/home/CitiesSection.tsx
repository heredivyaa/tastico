"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";

import { CityCard } from "@/data/home-data";
import { useCities } from "@/hooks/useCities";

interface City {
  id: string;
  name: string;
  district: string;
  state: string;
  image?: {
    url: string;
  } | null;
}

export default function CitiesSection() {
  const { data, isLoading, error } = useCities();

  // ✅ FIX IS HERE
  const cities: City[] = data?.cities ?? [];

  console.log("Cities:", cities);
  console.log("Length:", cities.length);

  if (isLoading) {
    return (
      <section className="py-20 text-center">
        <p className="text-lg font-medium">Loading cities...</p>
      </section>
    );
  }

  if (error || !cities.length) return null;

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12 uppercase tracking-wide">
          Serving Major Cities
        </h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          slidesPerView={1.2}
          loop
          speed={6000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            1024: { slidesPerView: 4.2 },
          }}
          className="!overflow-visible"
        >
          {cities.map((city) => (
            <SwiperSlide key={city.id}>
              <CityCard city={city} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
