"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade, Parallax } from "swiper/modules";

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { Spinner } from "../ui/spinner";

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

  if (!slides.length) return <div className="min-h-56 flex justify-center items-center">
    <Spinner size={40} className="text-primary" />
  </div>

  return (
    <section className="relative overflow-hidden">
      <div className=" mx-auto">
        <div className="relative group shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] rounded-md overflow-hidden border border-white/5">

          {/* MODERN BACKGROUND LAYERS */}
          <div className="absolute inset-0 z-10 pointer-events-none opacity-20">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
          </div>

          {/* Decorative Glows */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-soft z-10 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full animate-float z-10 pointer-events-none" />

          <Swiper
            modules={[Autoplay, Navigation, Pagination, EffectFade, Parallax]}
            loop={true}
            effect="fade"
            parallax={true}
            fadeEffect={{ crossFade: true }}
            speed={1000}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            pagination={{
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className}"></span>`;
              }
            }}
            grabCursor={true}
            className="w-full h-[300px] xs:h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] xl:h-[750px]"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={slide.id}>
                <div className="relative w-full h-full overflow-hidden">

                  {/* Background Image with Parallax & Ken Burns Effect */}
                  <div
                    className="absolute inset-0 scale-110"
                    data-swiper-parallax="30%"
                  >
                    <Image
                      src={slide.image?.url}
                      alt={slide.title}
                      fill
                      priority={index === 0}
                      className="object-cover transition-transform duration-[10000ms] ease-linear group-hover:scale-125"
                    />

                    {/* Gradient Depth Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent z-10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-10" />
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex items-center justify-start px-6 sm:px-12 md:px-20 lg:px-24 xl:px-32 z-20">
                    <div className="max-w-4xl">

                      {/* Subtitle / Category Badge */}


                      {/* Title with Parallax & Modern Shine */}
                      <h1
                        data-swiper-parallax="-400"
                        className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-2 tracking-tight drop-shadow-2xl"
                      >
                        <span className="inline-block gradient-text-shine">
                          {slide.title}
                        </span>
                      </h1>

                      {/* Subtitle with Parallax */}
                      {slide.subtitle && (
                        <p
                          data-swiper-parallax="-600"
                          className="text-base sm:text-xl lg:text-2xl text-white/80 font-medium max-w-xl md:max-w-2xl leading-relaxed mb-10 drop-shadow-lg"
                        >
                          {slide.subtitle}
                        </p>
                      )}

                      {/* Staggered Buttons */}
                      <div
                        data-swiper-parallax="-800"
                        className="flex flex-wrap gap-1 sm:gap-4"
                      >
                        <Link
                          href="/user/booking/create"
                          className="group relative px-4 py-2 rounded-xl bg-primary text-primary-foreground font-black text-sm sm:text-base uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 overflow-hidden"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            Start Booking
                            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </span>
                          <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0" />
                        </Link>

                        <Link
                          href="/services"
                          className="group px-4 py-2 rounded-xl glass-card-light border border-white/20 text-white font-black text-sm sm:text-base uppercase tracking-wider transition-all duration-300 hover:bg-white hover:text-black hover:scale-105 active:scale-95 shadow-xl"
                        >
                          View Our Services
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* CUSTOM NAVIGATION BUTTONS */}
          <div className="absolute bottom-10 right-10 z-30 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <button className="swiper-button-prev-custom w-14 h-14 rounded-full glass-card-strong border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:bg-primary hover:text-white hover:scale-110 active:scale-90">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="swiper-button-next-custom w-14 h-14 rounded-full glass-card-strong border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:bg-primary hover:text-white hover:scale-110 active:scale-90">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet {
          width: 40px !important;
          height: 4px !important;
          border-radius: 2px !important;
          background: rgba(255, 255, 255, 0.2) !important;
          opacity: 1 !important;
          transition: all 0.5s ease-in-out !important;
          margin: 0 4px !important;
        }

        .swiper-pagination-bullet-active {
          background: #fff !important;
          width: 80px !important;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.5);
        }

        .swiper-pagination {
          bottom: 40px !important;
          left: 32px !important;
          text-align: left !important;
          width: auto !important;
        }

        @media (max-width: 640px) {
          .swiper-pagination {
             left: 24px !important;
             bottom: 24px !important;
          }
          .swiper-pagination-bullet { width: 20px !important; }
          .swiper-pagination-bullet-active { width: 40px !important; }
        }
      `}</style>
    </section>
  );
}
