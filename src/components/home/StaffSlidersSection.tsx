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
      <div className="flex items-center gap-4">
        <span className="h-[2px] w-12 bg-primary" />
        <h3 className="text-2xl md:text-3xl font-black text-foreground uppercase tracking-tight">
          {title}
        </h3>
      </div>

      {/* SLIDER */}
      <div className="relative">
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-background to-transparent" />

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

  const chefStaff = partners.filter((p: any) =>
    p.serviceCategories?.some((c: string) => c === "CHEF" || c === "COOK")
  );
  const bartenderStaff = partners.filter((p: any) =>
    p.serviceCategories?.includes("BARTENDER")
  );
  const waiterStaff = partners.filter((p: any) =>
    p.serviceCategories?.some((c: string) => c === "WAITER" || c === "CLEANER")
  );

  return (
    <section className="bg-background py-24 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 space-y-32">

        {/* HERO */}
        <div className="max-w-3xl space-y-6">
          <h2 className="text-5xl md:text-7xl font-black text-foreground leading-none">
            OUR PRO <span className="text-primary">NETWORK.</span>
          </h2>
          <p className="text-muted-foreground text-xl font-medium leading-relaxed">
            Hand-picked professionals verified for elite hospitality.
            Select your staff and we'll calculate the menu.
          </p>
        </div>

        {/* SLIDERS */}
        <div className="space-y-4">
          <StaffRowSlider title="Culinary Masters" data={chefStaff} speed={8000} />
          <StaffRowSlider title="Mixology Experts" data={bartenderStaff} speed={7000} />
          <StaffRowSlider title="Service & Hygiene" data={waiterStaff} speed={6000} />
        </div>

      </div>
    </section>
  );
}
