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
    <div className="relative space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12">
      {/* Enhanced Header - Responsive */}
      <div className="flex items-center gap-3 sm:gap-4 animate-slide-up px-2 sm:px-0">
        <div className="h-0.5 sm:h-1 w-12 sm:w-14 md:w-16 bg-gradient-to-r from-primary to-primary/50 rounded-full"></div>
        <h3 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-foreground uppercase tracking-tight">
          {title}
        </h3>
        <div className="flex-1 h-px bg-border"></div>
      </div>

      {/* Enhanced Slider - Responsive */}
      <div className="relative">
        <Swiper
          modules={[Autoplay]}
          loop={canLoop}
          slidesPerView={1.15}
          spaceBetween={16}
          speed={speed}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            480: { slidesPerView: 1.5, spaceBetween: 18 },
            640: { slidesPerView: 2.2, spaceBetween: 20 },
            768: { slidesPerView: 2.5, spaceBetween: 24 },
            1024: { slidesPerView: 3.5, spaceBetween: 28 },
            1280: { slidesPerView: 4.5, spaceBetween: 32 },
            1536: { slidesPerView: 5.5, spaceBetween: 36 },
          }}
          className="staff-swiper !overflow-visible"
        >
          {data.map((partner, index) => (
            <SwiperSlide
              key={partner.id}
              className="group"
            >
              <div 
                style={{ '--index': index } as React.CSSProperties}
                className="hover-lift stagger-animation"
              >
                <StaffCard staff={partner} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        
        {/* Subtle gradient overlay at edges - Responsive */}
        <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-4 md:w-8 bg-gradient-to-r from-background to-transparent pointer-events-none z-10"></div>
        <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-4 md:w-8 bg-gradient-to-l from-background to-transparent pointer-events-none z-10"></div>
      </div>
    </div>
  );
}

export default function StaffSlidersSection() {
  const { data, isLoading, isError } = usePartners("");
  const partners = data ?? [];

  if (isLoading) {
    return (
      <section className="section-spacing-sm bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Spinner size={40} className="text-primary mx-auto" />
          <p className="text-muted-foreground">Loading our talented staff...</p>
        </div>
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
    <section className="section-spacing bg-background relative overflow-hidden">
      {/* Background enhancement - Responsive */}
      <div className="absolute inset-0 gradient-mesh opacity-50" />
      <div className="absolute top-1/4 -right-20 sm:-right-24 md:-right-32 w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 bg-primary/5 rounded-full blur-[100px] sm:blur-[120px]" />
      
      <div className="container-responsive space-y-10 sm:space-y-12 md:space-y-14 lg:space-y-16 relative z-10">

        {/* Enhanced Hero Section - Responsive */}
        <div className="text-center lg:text-left space-y-4 sm:space-y-5 md:space-y-6 animate-fade-in-up px-2 sm:px-0">
          <div className="inline-flex items-center gap-2 md:gap-3 mb-3 sm:mb-4 text-primary">
            <div className="h-px w-6 sm:w-8 bg-primary"></div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em]">Our Professional Team</span>
            <div className="h-px w-6 sm:w-8 bg-primary"></div>
          </div>
          
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-black text-foreground leading-tight">
            Your <span className="text-primary italic">Expert Services</span> – Refined
          </h2>
          
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground font-medium leading-relaxed max-w-2xl lg:max-w-3xl mx-auto lg:mx-0">
            Hand-picked professionals verified for elite hospitality.
            <span className="block mt-2 text-foreground/80">Select your staff, Cook, Bartender, Waiter, Cleaner and we'll handle the rest.</span>
          </p>
        </div>

        {/* Enhanced Sliders with section spacing - Responsive */}
        <div className="space-y-10 sm:space-y-12 md:space-y-14 lg:space-y-16">
          <div className="animate-on-scroll">
            <StaffRowSlider title="👩🏻‍🍳 Chef & Cook" data={chefStaff} speed={8000} />
          </div>
          
          <div className="animate-on-scroll">
            <StaffRowSlider title="🍸 Bartender" data={bartenderStaff} speed={7000} />
          </div>
          
          <div className="animate-on-scroll">
            <StaffRowSlider title="🍽️ Waiter & 🧹 Cleaner Service" data={waiterStaff} speed={6000} />
          </div>
        </div>

      </div>
    </section>
  );
}
