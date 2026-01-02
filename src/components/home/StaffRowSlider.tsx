"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { StaffCard } from "@/data/home-data";

import "swiper/css";
import "swiper/css/autoplay";


interface RowSliderProps {
  title: string;
  data: any[];
  speed?: number;
}

export default function StaffRowSlider({
  title,
  data,
  speed = 6000,
}: RowSliderProps) {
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
        {data.map((staff) => (
          <SwiperSlide key={staff.id}>
            <StaffCard staff={staff} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
