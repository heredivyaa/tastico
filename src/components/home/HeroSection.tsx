"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectCreative } from "swiper/modules";

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-creative";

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

  if (!slides.length) return <div className="h-[200px] sm:h-[250px] md:h-[400px] lg:h-[500px] animate-pulse bg-muted/20" />;

  return (
    <section className="sm:py-1">
      <div className="max-w-[1600px]  sm:px-1">
        <div className="relative group shadow-lg rounded-md overflow-hidden">
          {/* Floating Decorative Elements */}
          <div className="absolute top-10 right-10 w-32 h-32 bg-primary/20 blur-3xl rounded-full animate-pulse-soft z-10 pointer-events-none" />
          <div className="absolute bottom-20 left-10 w-48 h-48 bg-primary/10 blur-[80px] rounded-full animate-float z-10 pointer-events-none" />

          <Swiper
            modules={[Autoplay, Navigation, Pagination, EffectCreative]}
            loop={true}
            effect="creative"
            creativeEffect={{
              prev: {
                shadow: false,
                translate: ["-20%", 0, -1],
                opacity: 0,
              },
              next: {
                translate: ["100%", 0, 0],
                opacity: 1,
              },
            }}
            speed={800}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
              dynamicMainBullets: 3
            }}
            grabCursor={true}
            touchRatio={1.5}
            threshold={10}
            className="w-full h-[250px] xs:h-[300px] sm:h-[350px] md:h-[500px] lg:h-[600px] xl:h-[650px] 2xl:h-[700px]"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={slide.id}>
                <div className="relative w-full h-full">
                  {/* Background Image with enhanced overlay */}
                  <Image
                    src={slide.image?.url}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                  />

                  {/* Enhanced multi-layer gradient overlay for perfect readability */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20 md:bg-gradient-to-r md:from-black/75 md:via-black/45 md:to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Content Overlay - Enhanced with depth */}
                  <div className="absolute inset-0 flex items-center justify-start px-4 sm:px-6 md:px-10 lg:px-16 z-20">
                    <div className="max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl animate-fade-in-up">
                      <div className="space-y-3 sm:space-y-4 md:space-y-6 lg:space-y-8">
                        {/* Enhanced Title with gradient shine effect */}
                        <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight sm:leading-tight md:leading-none">
                          <span className="inline-block gradient-text-shine animate-shimmer text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                            {slide.title}
                          </span>
                        </h1>

                        {/* Subtitle with enhanced shadow for depth */}
                        {slide.subtitle && (
                          <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-white/95 font-medium max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                            {slide.subtitle}
                          </p>
                        )}

                        {/* Enhanced Action Buttons with better visual hierarchy */}
                        <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 md:gap-5 lg:gap-6 pt-2 sm:pt-3 md:pt-4">
                          <Link
                            href="/user/booking/create"
                            className="group btn-modern btn-gradient hover-scale focus-ring transform-gpu shadow-2xl text-xs sm:text-sm md:text-base px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5"
                          >
                            <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                              <span className="whitespace-nowrap font-black">Create Booking</span>
                              <svg className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                              </svg>
                            </span>
                          </Link>

                          <Link
                            href="/services"
                            className="group btn-modern btn-outline-glow backdrop-blur-md bg-white/10 hover:bg-white hover:text-[#800020] focus-ring text-xs sm:text-sm md:text-base px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-3.5 shadow-xl"
                          >
                            <span className="flex items-center justify-center gap-2 sm:gap-3 font-black">
                              <span className="whitespace-nowrap">Explore Services</span>
                              <svg className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:rotate-90 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                              </svg>
                            </span>
                          </Link>
                        </div>

                        {/* Trust indicators with enhanced badges */}
                        <div className="hidden xs:flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 md:gap-6 pt-1 sm:pt-2">
                          <div className="flex items-center gap-2 badge badge-success bg-green-500/20 border-green-400/40 backdrop-blur-sm px-3 py-2 shadow-lg">
                            <div className="status-dot status-dot-pulse bg-green-400"></div>
                            <span className="whitespace-nowrap font-bold text-white">Trusted by 1000+ families</span>
                          </div>
                          <div className="flex items-center gap-2 badge badge-primary bg-yellow-500/20 border-yellow-400/40 backdrop-blur-sm px-3 py-2 shadow-lg">
                            <div className="status-dot status-dot-pulse bg-yellow-400"></div>
                            <span className="whitespace-nowrap font-bold text-white">5★ Premium Service</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Enhanced Navigation Buttons with glassmorphism */}
          <button className="swiper-button-prev-custom absolute left-1 sm:left-2 md:left-4 top-1/2 -translate-y-1/2 z-30 glass-card-light p-2 sm:p-3 md:p-4 shadow-2xl rounded-lg sm:rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:glass-card-strong hover:scale-110 hover:shadow-primary focus-ring btn-icon">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button className="swiper-button-next-custom absolute right-1 sm:right-2 md:right-4 top-1/2 -translate-y-1/2 z-30 glass-card-light p-2 sm:p-3 md:p-4 shadow-2xl rounded-lg sm:rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:glass-card-strong hover:scale-110 hover:shadow-primary focus-ring btn-icon">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <style jsx global>{`
        /* Enhanced pagination bullets - Responsive with smooth transitions */
        .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgba(255, 255, 255, 0.6) !important;
          opacity: 0.7;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1) !important;
          border: 1.5px solid rgba(255, 255, 255, 0.4) !important;
        }
        
        @media (min-width: 640px) {
          .swiper-pagination-bullet {
            width: 10px !important;
            height: 10px !important;
            border: 2px solid rgba(255, 255, 255, 0.5) !important;
          }
        }
        
        @media (min-width: 768px) {
          .swiper-pagination-bullet {
            width: 12px !important;
            height: 12px !important;
          }
        }
        
        .swiper-pagination-bullet-active {
          opacity: 1;
          width: 32px;
          border-radius: 6px;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.9) 100%) !important;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4) !important;
          border: 2px solid rgba(255, 255, 255, 0.9) !important;
          transform: scale(1.1);
        }
        
        @media (min-width: 640px) {
          .swiper-pagination-bullet-active {
            width: 36px !important;
            border-radius: 7px !important;
          }
        }
        
        @media (min-width: 768px) {
          .swiper-pagination-bullet-active {
            width: 40px !important;
            border-radius: 8px !important;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5) !important;
          }
        }
        
        .swiper-pagination {
          bottom: 16px !important;
          text-align: center !important;
        }
        
        @media (min-width: 640px) {
          .swiper-pagination {
            bottom: 20px !important;
          }
        }
        
        @media (min-width: 768px) {
          .swiper-pagination {
            bottom: 24px !important;
          }
        }
        
        /* Enhanced hover effects */
        .swiper-pagination-bullet:hover {
          opacity: 1 !important;
          transform: scale(1.3) !important;
          background: rgba(255, 255, 255, 0.8) !important;
        }

        /* Smooth slide transitions */
        .swiper-slide {
          transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }

        /* Custom navigation button hover effects */
        .swiper-button-prev-custom,
        .swiper-button-next-custom {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
      `}</style>
    </section>
  );
}
