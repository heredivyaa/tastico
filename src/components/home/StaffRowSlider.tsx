"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";
import { FaStar } from "react-icons/fa";


interface RowSliderProps {
  title: string;
  data: any[];
  speed?: number;
}
export interface Staff {
  name: string;
  role: string;
  rating: number;
  reviews: string;
  image: string;
}


const StaffCard = ({ staff }: { staff: Staff }) => (
  <div className="flex-shrink-0 w-64">
    <div className="flex flex-col items-center p-4 bg-white rounded-xl transition duration-300 hover:shadow-xl w-full border border-gray-100 min-h-[250px] shadow-lg">
      <div className="w-24 h-24 bg-gray-200 rounded-full mb-3 border-4 border-[#800020] overflow-hidden relative">
        <div
          className="absolute inset-0 bg-cover bg-center bg-gray-300"
          style={{ backgroundImage: `url(${staff.image})` }}
        />
      </div>

      <h3 className="font-semibold text-gray-800 text-center text-lg">{staff.name}</h3>
      <p className="text-sm font-medium text-[#800020] mb-2">{staff.role}</p>

      <div className="flex items-center text-sm mt-1">
        <FaStar className="text-yellow-500 mr-1" />
        <span className="font-bold text-gray-700">{staff.rating}</span>
        <span className="text-gray-500 ml-2">({staff.reviews})</span>
      </div>

      <a
        href={`/user/profile?id=${staff.name}`}
        className="mt-3 text-sm text-[#800020] hover:text-[#a00030] hover:underline font-semibold"
      >
        View Profile
      </a>
    </div>
  </div>
);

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
