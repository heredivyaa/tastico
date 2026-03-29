"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

import { usePartners } from "@/hooks/services/partner/usePartners";
import { Spinner } from "../ui/spinner";
import { StaffCard } from "../cards/StaffCard";

interface RowSliderProps {
  title: string;
  data: any[];
  speed?: number;
}

function StaffRowSlider({ title, data, speed = 6000 }: RowSliderProps) {
  if (!data.length) return null;
  const canLoop = data.length >= 5;

  return (
    <div className="relative space-y-10 md:px-10">
      {/* HEADER */}
      {title && (
        <div className="flex items-center gap-4">
          <h3 className="text-2xl md:text-3xl font-black text-foreground uppercase tracking-tight">
            {title}
          </h3>
        </div>
      )}

      {/* SLIDER */}
      <div className="relative">

        <Swiper
          modules={[Autoplay]}
          loop={canLoop}
          slidesPerView={1.2}
          spaceBetween={20}
          speed={speed}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: { slidesPerView: 2.2, spaceBetween: 24 },
            768: { slidesPerView: 3.2, spaceBetween: 28 },
            1024: { slidesPerView: 4.5, spaceBetween: 32 },
          }}
          className="staff-swiper !overflow-visible"
        >
          {data.map((partner) => (
            <SwiperSlide
              key={partner.id}
              className="transition-transform duration-300 hover:-translate-y-1"
            >
              <StaffCard staff={partner} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default function StaffSlidersSection() {
  const { data, isLoading, isError } = usePartners("");
  const partners = data ?? [];

  if (isLoading) {
    return (
      <section className="bg-background h-96 flex items-center justify-center">
        <Spinner size={40} className="text-primary" />
      </section>
    );
  }

  if (isError || !partners.length) return null;

  // All partners in continuous view row

  return (
    <section className="bg-background py-10 sm:py-12 md:py-14 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 space-y-8">

        {/* HERO */}
        <div className="space-y-4 text-left max-w-2xl px-2">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary transition-all hover:tracking-[0.4em] duration-500 cursor-default">Elite Professionals</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-foreground uppercase tracking-tight leading-none">
            Your Expert <span className="text-primary italic">Services</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base font-medium leading-relaxed border-l-2 border-primary/20 pl-4">
            Hand-picked professionals verified for elite hospitality. 
            Trusted partners for your most curated home experiences.
          </p>
        </div>

        {/* SLIDERS */}
        <div className="space-y-4">
          <StaffRowSlider title="" data={partners} speed={7000} />
        </div>

      </div>
    </section>
  );
}
