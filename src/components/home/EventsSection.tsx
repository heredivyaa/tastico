"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Sparkles, ArrowRight, Calendar } from "lucide-react";

import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { useEventList } from "@/hooks/admin/event/useEventList";
import { Spinner } from "../ui/spinner";

export default function EventsSection() {
  const { data, isLoading, isError } = useEventList();
  const events = data ?? [];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh] bg-brand-forest">
        <Spinner size={40} className="text-brand-green" />
      </div>
    );
  }

  if (isError || !events.length) return null;

  return (
    <section className="bg-brand-forest py-12 sm:py-16 md:py-20 relative overflow-hidden animate-on-scroll">
      {/* Simple Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/10 blur-[120px] rounded-full animate-float" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/5 blur-[150px] rounded-full animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Enhanced HEADER with gradient accents */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 md:mb-12 gap-4 sm:gap-6">
          <div className="space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 glass-card-light border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full backdrop-blur-md hover-glow">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-orange animate-pulse" />
              <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">
                Signature Celebrations
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-wide uppercase">
              <span className="gradient-text-shine">UPCOMING EVENTS</span>{" "}
              <span className="relative inline-block">
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-green to-transparent blur-sm" />
              </span>
              <span className="text-brand-green">.</span>
            </h2>
            <p className="text-white/60 max-w-lg text-sm sm:text-base font-medium leading-relaxed">
              Curated hospitality for moments that deserve nothing less than perfection.
            </p>
          </div>
        </div>

        {/* Smooth Premium SWIPER */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={16}
            slidesPerView={1.5}
            loop={events.length > 3}
            speed={600}
            autoplay={{ 
              delay: 3500, 
              disableOnInteraction: false,
              pauseOnMouseEnter: true 
            }}
            pagination={{ 
              clickable: true,
              dynamicBullets: true,
              dynamicMainBullets: 3
            }}
            navigation={{
              nextEl: '.event-button-next',
              prevEl: '.event-button-prev',
            }}
            breakpoints={{
              480: { slidesPerView: 2, spaceBetween: 18 },
              640: { slidesPerView: 2.3, spaceBetween: 20 },
              768: { slidesPerView: 2.5, spaceBetween: 22 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 3.5, spaceBetween: 28 },
            }}
            className="event-swiper-smooth pb-14"
          >
            {events.map((event: any, index: number) => (
              <SwiperSlide key={event.id}>
                <Link 
                  href={`/services/events/${event.id}`} 
                  className="block group"
                >
                  {/* Smooth Premium Card - Mobile Optimized */}
                  <div className="relative aspect-[3/4.2] sm:aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border-2 border-white/10 transition-all duration-500 ease-out group-hover:border-brand-orange/50 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-brand-orange/20 bg-brand-forest/50">
                    
                    {/* Image with smooth zoom */}
                    <div className="absolute inset-0 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                        style={{
                          backgroundImage: `url(${event.image?.url || '/event.jpg'})`,
                        }}
                      />
                    </div>

                    {/* Smooth gradient overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-forest via-brand-forest/60 to-transparent transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-brand-orange/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Smooth shine effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                    </div>

                    {/* Calendar Badge - Mobile Optimized */}
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20">
                      <div className="relative transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        <div className="absolute inset-0 bg-brand-orange/40 blur-xl rounded-xl animate-pulse" />
                        <div className="relative bg-gradient-to-br from-brand-orange to-brand-orange/80 p-2 sm:p-3 rounded-lg sm:rounded-xl shadow-xl">
                          <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Content - Mobile Optimized */}
                    <div className="absolute inset-0 p-3 sm:p-4 md:p-5 flex flex-col justify-end">
                      <div className="space-y-2 sm:space-y-3 relative z-10">
                        
                        {/* Event Badge - Mobile Optimized */}
                        <div className="inline-flex w-fit">
                          <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-wider px-2 py-1 sm:px-3 sm:py-1.5 bg-brand-green/20 text-brand-green border border-brand-green/30 rounded-full backdrop-blur-md">
                            Special Event
                          </span>
                        </div>

                        {/* Title - Mobile Optimized */}
                        <h3 className="text-sm sm:text-lg md:text-xl lg:text-2xl font-black text-white leading-tight tracking-tight group-hover:text-brand-orange transition-colors duration-300 line-clamp-2">
                          {event.name}
                        </h3>
                        
                        {/* Price Card - Mobile Optimized */}
                        <div className="glass-card-light backdrop-blur-xl p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-xl border border-white/20 group-hover:bg-brand-green/90 group-hover:border-brand-green transition-all duration-300">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <p className="text-[8px] sm:text-[9px] md:text-[10px] font-bold text-white/70 group-hover:text-brand-forest/80 uppercase tracking-wider">Starting From</p>
                              <p className="text-base sm:text-xl md:text-2xl lg:text-3xl font-black text-white group-hover:text-brand-forest transition-colors duration-300">₹{event.price}</p>
                            </div>
                            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-primary-foreground flex items-center justify-center text-brand-forest group-hover:translate-x-1 transition-all duration-300 shadow-lg flex-shrink-0">
                              <ArrowRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Smooth Navigation Buttons */}
          <button className="event-button-prev hidden lg:flex absolute -left-4 top-1/2 -translate-y-1/2 z-40 glass-card-strong backdrop-blur-xl p-3 rounded-full shadow-xl border border-white/20 hover:border-brand-orange hover:bg-brand-orange/20 transition-all duration-300 hover:scale-110 group/btn">
            <svg className="w-5 h-5 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button className="event-button-next hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-40 glass-card-strong backdrop-blur-xl p-3 rounded-full shadow-xl border border-white/20 hover:border-brand-orange hover:bg-brand-orange/20 transition-all duration-300 hover:scale-110 group/btn">
            <svg className="w-5 h-5 text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <style jsx global>{`
        /* Simple Smooth Pagination */
        .event-swiper-smooth .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: rgba(255, 255, 255, 0.4) !important;
          opacity: 0.6;
          transition: all 0.3s ease !important;
          border: 1.5px solid rgba(255, 255, 255, 0.3) !important;
        }

        .event-swiper-smooth .swiper-pagination-bullet-active {
          width: 28px;
          border-radius: 6px;
          background: #00BC7D !important;
          opacity: 1;
          border: 2px solid rgba(0,188,125,0.5) !important;
          box-shadow: 0 2px 8px rgba(0, 188, 125, 0.4) !important;
        }

        /* Smooth Transitions */
        .event-swiper-smooth .swiper-slide {
          transition: all 0.4s ease !important;
        }

        @media (min-width: 640px) {
          .event-swiper-smooth .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
          }
          .event-swiper-smooth .swiper-pagination-bullet-active {
            width: 32px;
          }
        }
      `}</style>
    </section>
  );
}
