"use client";

import React from "react";
import { ChefHat, ArrowRight } from "lucide-react";
import { FaGlassMartini, FaUserTie } from "react-icons/fa";
import { GiCook, GiVacuumCleaner } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import {
  toggleServiceCategory,
  ServiceCategory,
} from "@/store/booking/booking.slice";
import { RootState } from "@/store";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

type Service = {
  name: string;
  price: string;
  icon: React.ElementType;
  value: ServiceCategory;
};

const services: Service[] = [
  { name: "Chef", price: "₹3500+", icon: ChefHat, value: "CHEF" },
  { name: "Cook", price: "₹2000+", icon: GiCook, value: "COOK" },
  { name: "Bartender", price: "₹1800+", icon: FaGlassMartini, value: "BARTENDER" },
  { name: "Waiter", price: "₹1200+", icon: FaUserTie, value: "WAITER" },
  { name: "Cleaner", price: "₹1000+", icon: GiVacuumCleaner, value: "CLEANER" },
];

export default function BookingServicesSection() {
  const dispatch = useDispatch();
  const router = useRouter();

  const selectedServices = useSelector(
    (state: RootState) => state.booking.serviceCategory
  );

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* IMPROVED ACCENT BLOBS - More diffused for depth */}
      <div className="absolute top-0 -left-20 w-96 h-96  rounded-full blur-[140px] opacity-50" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-primary/15 rounded-full blur-[140px] opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-10 md:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-foreground mb-4 md:mb-8 tracking-tighter italic uppercase">
            BOOK THE <span className="text-primary not-italic">SERVICE</span>
          </h2>

          <p className="text-sm sm:text-base md:text-xl text-muted-foreground max-w-xl mx-auto font-medium leading-relaxed">
            From gourmet dinners to daily assistance—select the experts you need.
            <span className="block mt-2 font-bold text-foreground/80">We handle the staff and the ingredients.</span>
          </p>
        </div>

        {/* ================= MOBILE AUTO SWIPER ================= */}
        <div className="md:hidden">
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1.3}
            centeredSlides={true}
            spaceBetween={20}
            loop
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
          >
            {services.map((service) => {
              const Icon = service.icon;
              const active = selectedServices.includes(service.value);

              return (
                <SwiperSlide key={service.name}>
                  <div
                    onClick={() => {
                      dispatch(toggleServiceCategory(service.value));
                      router.push("/user/booking/create");
                    }}
                    className={`
                      relative cursor-pointer w-full
                      rounded-lg p-6
                      bg-card/40 backdrop-blur-md
                      border-2 transition-all duration-500
                      flex flex-col items-center
                      ${active ? "border-primary scale-105 shadow-xl" : "border-border"}
                    `}
                  >
                    <div className={`mb-4 p-4 rounded-2xl ${active ? "bg-primary text-primary-foreground" : "bg-muted text-primary"}`}>
                      <Icon size={28} />
                    </div>
                    <h3 className="font-extrabold text-lg text-foreground mb-1 uppercase tracking-tight">{service.name}</h3>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Starts at</p>
                    <p className="text-xl font-black text-primary">{service.price}</p>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>

        {/* ================= DESKTOP GRID ================= */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-5 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            const active = selectedServices.includes(service.value);

            return (
              <div
                key={service.name}
                onClick={() => {
                  dispatch(toggleServiceCategory(service.value));
                  router.push("/user/booking/create");
                }}
                className={`
                  relative group cursor-pointer
                  rounded-lg p-5
                  bg-card/50 backdrop-blur-xl
                  border-2 transition-all duration-500 ease-out
                  flex flex-col items-center text-center
                  hover:-translate-y-4 hover:shadow-2xl hover:shadow-primary/20
                  ${active ? "border-primary ring-4 ring-primary/10" : "border-border hover:border-primary/50"}
                `}
              >
                {/* ICON CONTAINER */}
                <div
                  className={`
                    mb-8 p-5 rounded-xl transition-transform duration-500 group-hover:scale-110
                    ${active ? "bg-primary text-primary-foreground shadow-lg" : "bg-muted text-primary group-hover:bg-primary group-hover:text-primary-foreground"}
                  `}
                >
                  <Icon size={40} />
                </div>

                <h3 className="font-black text-2xl text-foreground mb-3 uppercase tracking-tighter">
                  {service.name}
                </h3>

                <div className="space-y-0.5">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">
                    Starting At
                  </p>
                  <p className="text-2xl font-black text-primary">
                    {service.price}
                  </p>
                </div>

                {/* ANIMATED INDICATOR */}
                {active && (
                  <div className="absolute top-6 right-6 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
                  </div>
                )}

                {/* HOVER ARROW */}
                <div className="mt-8 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex items-center gap-2 bg-primary text-primary-foreground p-2 rounded-xl font-bold text-sm">
                    BOOK NOW <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}