"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export default function HeroSection() {
  const [slides, setSlides] = useState<any[]>([]);

  useEffect(() => {
    async function loadSlides() {
      try {
        const res = await axios.get("/api/services/hero-slide/list");
        setSlides(res.data.slides || []);
      } catch (err) {
        console.error("Failed to load slides", err);
      }
    }
    loadSlides();
  }, []);

  if (!slides.length) return <div className="h-[250px] md:h-[500px]  animate-pulse" />;

  return (
    <section className="sm:py-1">
      <div className="max-w-[1600px]  sm:px-1">
        <div className="relative group shadow-lg rounded-md overflow-hidden">
          <Swiper
            modules={[Autoplay, Navigation, Pagination, EffectFade]}
            loop={true}
            effect="fade"
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            pagination={{ clickable: true }}
            className="w-full h-[250px] sm:h-[350px] md:h-[560px]"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="relative w-full h-full">
                  {/* Background Image */}
                  <Image
                    src={slide.image?.url}
                    alt={slide.title}
                    fill
                    priority
                    className="object-cover md:object-fill"
                  />

                  {/* --- ACTION OVERLAY (Kept your colors) --- */}
                  <div className="absolute inset-0 flex items-center justify-start px-6 md:px-16">
                    <div className="max-w-xl p-5 md:p-8 rounded-2xl   animate-in fade-in slide-in-from-left-5 duration-700">
                      <h2 className="text-2xl md:text-5xl font-black  drop-shadow-lg leading-tight">
                        {slide.title}
                      </h2>
                      
                      {slide.subtitle && (
                        <p className="mt-2 md:mt-4 text-sm md:text-lg   font-medium drop-shadow-md">
                          {slide.subtitle}
                        </p>
                      )}

                      {/* Your Specific Action Buttons */}
                      <div className="mt-6 md:mt-8 flex flex-wrap gap-3 md:gap-4">
                        <Link
                          href="/user/booking/create"
                          className="px-5 md:px-8 py-2 md:py-3 bg-white text-[#800020] font-bold rounded-full shadow-lg hover:bg-gray-100 transition-all uppercase text-xs md:text-sm tracking-wider"
                        >
                          Create Booking
                        </Link>
                        
                        <Link
                          href="/services"
                          className="px-5 md:px-8 py-2 md:py-3 border-2 border-white text-white font-bold rounded-full backdrop-blur-sm hover:bg-white hover:text-[#800020] transition-all uppercase text-xs md:text-sm tracking-wider"
                        >
                          Explore Services
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Flipkart-style Side Navigation */}
          <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10  p-2 py-8 md:p-3 md:py-12 shadow-xl rounded-r-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-white hidden md:block">
            <svg className="w-6 h-6 text-[#800020]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10  p-2 py-8 md:p-3 md:py-12 shadow-xl rounded-l-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-white hidden md:block">
            <svg className="w-6 h-6 text-[#800020]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: gray !important;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
          width: 24px;
          border-radius: 4px;
          background: gray !important;
        }
        .swiper-pagination {
          bottom: 20px !important;
        }
      `}</style>
    </section>
  );
}