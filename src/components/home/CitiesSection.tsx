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

  const cities: City[] = data?.cities ?? [];

  if (isLoading) {
    return (
      <section className="bg-primary py-24 text-center">
        <p className="text-lg font-medium text-primary-foreground/80">
          Loading cities...
        </p>
      </section>
    );
  }

  if (error || !cities.length) return null;

  return (
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-6 space-y-12">

        {/* HEADING */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary-foreground uppercase tracking-wide">
            Serving Major Cities
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            We are expanding across India to bring premium home-service
            experiences closer to you.
          </p>
        </div>

        {/* SLIDER */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          slidesPerView={1.2}
          loop
          speed={6000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            1024: { slidesPerView: 4.2 },
          }}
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
  