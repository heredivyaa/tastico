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
    <section className="bg-brand-forest py-20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* HEADER: Compact & Bold */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                Signature Celebrations
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter">
              BEYOND <span className="text-brand-green">EXPECTATION.</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-xs text-sm font-medium leading-relaxed">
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
                {/* Fixed Card Size: Changed aspect to 4/5 for a more compact height */}
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-white/10 transition-all duration-500 group-hover:border-brand-orange/40 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-black/50">
                  
                  {/* IMAGE */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${event.image?.url || '/event.jpg'})`,
                    }}
                  />

                  {/* OVERLAYS */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-forest via-brand-forest/20 to-transparent opacity-90" />

                  {/* MINI BADGE */}
                  <div className="absolute top-5 right-5">
                    <div className="bg-brand-orange p-2.5 rounded-xl shadow-lg transform group-hover:rotate-12 transition-transform">
                       <Calendar className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* COMPACT BOTTOM CONTENT */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <div className="space-y-3">
                      <h3 className="text-xl font-black text-white leading-none tracking-tight group-hover:text-brand-orange transition-colors">
                        {event.name}
                      </h3>
                      
                      <div className="flex items-center justify-between bg-white/5 backdrop-blur-md p-3 rounded-2xl border border-white/10 group-hover:bg-brand-green group-hover:border-transparent transition-all duration-300">
                        <div>
                          <p className="text-[9px] font-bold text-white/50 group-hover:text-brand-forest/70 uppercase">Starts from</p>
                          <p className="text-lg font-black text-white group-hover:text-brand-forest">₹{event.price}</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-forest group-hover:translate-x-1 transition-transform">
                          <ArrowRight className="w-4 h-4 text-primary-foreground" />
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