"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

export default function HeroSection() {
  const [slides, setSlides] = useState<any[]>([]);

  // ----------------------------------
  // FETCH HERO SLIDES
  // ----------------------------------
  useEffect(() => {
    async function loadSlides() {
      try {
        const res = await axios.get("/api/services/hero-slide/list");
        setSlides(res.data.slides || []);
      } catch (err) {
        console.error("Failed to load hero slides", err);
      }
    }

    loadSlides();
  }, []);

  if (!slides.length) return null;

  return (
    <section className="relative w-full h-screen md:h-[650px] overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade]}
        loop
        effect="fade"
        speed={1000}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image?.url})`,
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-[#800020]/20" />

              {/* Content */}
              <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
                <div>
                  <h1 className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-lg">
                    {slide.title}
                  </h1>

                  {slide.subtitle && (
                    <p className="mt-4 text-xl md:text-2xl text-white drop-shadow-lg">
                      {slide.subtitle}
                    </p>
                  )}

                  <Link
                    href="/services"
                    className="mt-10 inline-block px-10 py-4 bg-white text-[#800020] rounded-full text-lg font-bold shadow-2xl hover:bg-gray-100 transition uppercase tracking-wide"
                  >
                    Explore Services
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
