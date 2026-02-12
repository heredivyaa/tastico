"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Sparkles, ArrowRight, Calendar } from "lucide-react";

import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";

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
    <section className="bg-brand-forest py-20 relative overflow-hidden animate-on-scroll">
      {/* Enhanced Background Decor with animations */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 blur-[100px] rounded-full animate-float" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 blur-[150px] rounded-full animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Enhanced HEADER with gradient accents */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 glass-card-light border border-white/20 px-3 py-1.5 rounded-full backdrop-blur-md hover-glow">
              <Sparkles className="w-3.5 h-3.5 text-brand-orange animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
                Signature Celebrations
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter">
              UPCOMING{" "}
              <span className="relative inline-block">
                <span className="text-brand-green gradient-text-shine">EVENTS</span>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-green to-transparent blur-sm" />
              </span>
              <span className="text-brand-green">.</span>
            </h2>
          </div>
          <p className="text-white/50 max-w-xs text-sm font-medium leading-relaxed">
            Curated hospitality for moments that deserve nothing less than perfection.
          </p>
        </div>

        {/* SWIPER: Adjusted Card Size */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24} // Reduced space for tighter look
          slidesPerView={1.2}
          loop={events.length > 4}
          speed={1000}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.5 }, // More cards visible = cards look smaller
            1280: { slidesPerView: 4.2 },
          }}
          className="event-swiper !pb-12"
        >
          {events.map((event: any) => (
            <SwiperSlide key={event.id}>
              <Link href={`/services/events/${event.id}`} className="block group">
<<<<<<< HEAD
                {/* Enhanced Card with glassmorphism and premium effects */}
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border-2 border-white/20 transition-all duration-500 group-hover:border-brand-orange/60 group-hover:-translate-y-3 group-hover:shadow-2xl group-hover:shadow-brand-orange/20 card-interactive">
=======
                {/* Fixed Card Size: Changed aspect to 4/5 for a more compact height */}
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden border border-white/10 transition-all duration-500 group-hover:border-brand-orange/40 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-black/50">
>>>>>>> 3e2dc44a7f211a9c20c9d26fa9ad74df982b369f
                  
                  {/* Enhanced IMAGE with zoom effect */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url(${event.image?.url || '/event.jpg'})`,
                    }}
                  />

                  {/* Enhanced OVERLAYS with gradient depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-forest via-brand-forest/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-brand-orange/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                  {/* Enhanced MINI BADGE with pulse */}
                  <div className="absolute top-5 right-5 z-20">
                    <div className="relative">
                      <div className="absolute inset-0 bg-brand-orange/40 blur-xl rounded-xl animate-pulse" />
                      <div className="relative bg-gradient-to-br from-brand-orange to-brand-orange/80 p-2.5 rounded-xl shadow-2xl transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                        <Calendar className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Enhanced BOTTOM CONTENT with glassmorphism */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <div className="space-y-3 relative z-10">
                      <h3 className="text-xl font-black text-white leading-none tracking-tight group-hover:text-brand-orange transition-colors duration-300">
                        {event.name}
                      </h3>
                      
                      <div className="glass-card-light backdrop-blur-md p-3 rounded-2xl border border-white/20 group-hover:bg-brand-green group-hover:border-brand-green transition-all duration-300 hover-lift">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-[9px] font-bold text-white/60 group-hover:text-brand-forest/70 uppercase tracking-wider">Starts from</p>
                            <p className="text-lg font-black text-white group-hover:text-brand-forest">₹{event.price}</p>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-forest group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300 shadow-lg">
                            <ArrowRight className="w-4 h-4" />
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
      </div>

      <style jsx global>{`
        .event-swiper .swiper-pagination-bullet { background: #fff !important; opacity: 0.2; }
        .event-swiper .swiper-pagination-bullet-active { background: #00BC7D !important; opacity: 1; }
      `}</style>
    </section>
  );
}