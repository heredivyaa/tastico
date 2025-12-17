"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";

import {
  staffData,
  StaffCard,
  PRIMARY_COLOR,
} from "@/data/home-data";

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
    <div className="space-y-6">
      <h3 className="text-3xl font-bold text-white uppercase tracking-wide">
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
        className="!overflow-visible"
      >
        {data.map((staff, i) => (
          <SwiperSlide key={i}>
            <StaffCard staff={staff} />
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
  const chefStaff = staffData.filter(
    (s) => s.role === "Chef" || s.role === "Cook"
  );
  const bartenderStaff = staffData.filter(
    (s) => s.role === "Bartender"
  );
  const waiterStaff = staffData.filter(
    (s) => s.role === "Waiter" || s.role === "Cleaner"
  );

  return (
    <section
      className="py-20"
      style={{ backgroundColor: PRIMARY_COLOR }}
    >
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        {/* 1️⃣ Chefs */}
        <StaffRowSlider
          title="Meet Our Top Chefs & Cooks"
          data={chefStaff}
          speed={7000}
        />

        {/* 2️⃣ Bartenders */}
        <StaffRowSlider
          title="Professional Bartenders"
          data={bartenderStaff}
          speed={6000}
        />

        {/* 3️⃣ Waiters */}
        <StaffRowSlider
          title="Attentive Waiters & Event Cleaners"
          data={waiterStaff}
          speed={5000}
        />
      </div>
    </section>
  );
}
