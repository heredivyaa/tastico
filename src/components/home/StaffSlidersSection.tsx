"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";

import { usePartners } from "@/hooks/services/partner/usePartners";
import { Spinner } from "../ui/spinner";
import { StaffCard } from "../cards/StaffCard";

// ----------------------------------
// REUSABLE ROW SLIDER
// ----------------------------------
interface RowSliderProps {
  title: string;
  data: any[];
  speed?: number;
}

function StaffRowSlider({ title, data, speed = 6000 }: RowSliderProps) {
  if (!data.length) return null;

  return (
    <div className="space-y-8">
      <h3 className="text-3xl md:text-4xl font-extrabold text-primary-foreground uppercase tracking-wide">
        {title}
      </h3>

      <Swiper
        modules={[Autoplay]}
        loop
        slidesPerView={1.3}
        spaceBetween={32}
        speed={speed}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        allowTouchMove={false}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 4.2 },
        }}
      >
        {data.map((partner) => (
          <SwiperSlide key={partner.id}>
            <StaffCard staff={partner} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

// ----------------------------------
// MAIN SECTION
// ----------------------------------
export default function StaffSlidersSection() {
  const {
    data,
    isLoading,
    isError,
  } = usePartners("");

  const partners = data ?? [];


  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-48">
        <Spinner size={40} />
      </div>
    );
  }

  if (isError || !partners.length) return null;

  // ✅ FILTER BY serviceCategories
  const chefStaff = partners.filter((p: any) =>
    p.serviceCategories?.some(
      (c: string) => c === "CHEF" || c === "COOK"
    )
  );

  const bartenderStaff = partners.filter((p: any) =>
    p.serviceCategories?.includes("BARTENDER")
  );

  const waiterStaff = partners.filter((p: any) =>
    p.serviceCategories?.some(
      (c: string) => c === "WAITER" || c === "CLEANER"
    )
  );

  console.log(chefStaff,bartenderStaff,waiterStaff);

  return (
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-1 sm:px-6 space-y-24">

        <StaffRowSlider
          title="Meet Our Top Chefs & Cooks"
          data={chefStaff}
          speed={7000}
        />

        <StaffRowSlider
          title="Professional Bartenders"
          data={bartenderStaff}
          speed={6000}
        />

        <StaffRowSlider
          title="Attentive Waiters & Event Cleaners"
          data={waiterStaff}
          speed={5000}
        />

      </div>
    </section>
  );
}
