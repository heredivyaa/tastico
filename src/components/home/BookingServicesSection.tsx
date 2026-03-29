"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Image from "next/image";

import {
  toggleServiceCategory,
  setBookingField,
  ServiceCategory,
} from "@/store/booking/booking.slice";
import { RootState } from "@/store";

type Service = {
  name: string;
  price: string;
  value: ServiceCategory;
  imgUrl: string;
};

const services: Service[] = [
  { name: "Chef", price: "₹499+", value: "CHEF", imgUrl: "/images/staffService/Chef.png" },
  { name: "Cook", price: "₹399+", value: "COOK", imgUrl: "/images/staffService/Cook.png" },
  { name: "Singer", price: "₹3999+", value: "SINGER", imgUrl: "/images/staffService/singer.png" },
  { name: "Bartender", price: "₹499+", value: "BARTENDER", imgUrl: "/images/staffService/Bartender.png" },
  { name: "Waiter", price: "₹499+", value: "WAITER", imgUrl: "/images/staffService/waiter.png" },
  { name: "Cleaner", price: "₹499+", value: "CLEANER", imgUrl: "/images/staffService/Cleaner.png" },
];

export default function BookingServicesSection() {
  const dispatch = useDispatch();
  const router = useRouter();
  const selectedServices = useSelector(
    (state: RootState) => state.booking.serviceCategory
  );

  const handleCardClick = (serviceValue: ServiceCategory) => {
    const isSelected = selectedServices.includes(serviceValue);

    if (serviceValue === "SINGER") {
      dispatch(
        setBookingField({
          key: "serviceCategory",
          value: isSelected ? [] : ["SINGER"],
        })
      );
    } else if (selectedServices.includes("SINGER")) {
      dispatch(
        setBookingField({
          key: "serviceCategory",
          value: [serviceValue],
        })
      );
    } else if (serviceValue === "CHEF" || serviceValue === "COOK") {
      dispatch(
        setBookingField({
          key: "serviceCategory",
          value: isSelected ? [] : [serviceValue],
        })
      );
    } else {
      dispatch(toggleServiceCategory(serviceValue));
    }

    setTimeout(() => {
      router.push("/user/booking/create");
    }, 300);
  };

  return (
    <section className="py-16 sm:py-10 md:py-10 text-foreground relative overflow-hidden bg-background">
      {/* Background Decorative Elements - Responsive sizes */}
      <div className="absolute top-0 -left-10 w-48 sm:w-72 h-48 sm:h-72 bg-primary/10 blur-[80px] sm:blur-[120px] rounded-full" />
      <div className="absolute bottom-0 -right-10 w-48 sm:w-72 h-48 sm:h-72 bg-primary/5 blur-[80px] sm:blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 xs:px-6 relative z-10">
        {/* HEADER */}
        <div className="text-left mb-12 sm:mb-16 md:mb-24 animate-on-scroll slide-up max-w-2xl">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] mb-3 sm:mb-4 transition-all hover:bg-primary/20 cursor-default">
            Our Professionals
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-foreground uppercase tracking-tight leading-[1.1]">
            Reserve Your <br className="hidden sm:block" /> <span className="text-primary italic">Elite Staff</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-muted-foreground text-xs sm:text-sm md:text-base font-medium leading-relaxed border-l-2 border-primary/20 pl-4">
            Discover unmatched expertise for your home or events with our highly vetted specialist team. 
            Elevating your hospitality experience to world-class standards.
          </p>
        </div>

        {/* GRID - Optimized for all screen sizes */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 xs:gap-4">
          {services.map((service, index) => {
            const active = selectedServices.includes(service.value);

            return (
              <div
                key={service.name}
                onClick={() => handleCardClick(service.value)}
                className={`
                  relative group rounded-[1.5rem] xs:rounded-[2rem] overflow-hidden cursor-pointer 
                  transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
                  bg-card/30 border border-border/10
                  hover:-translate-y-2 sm:hover:-translate-y-3 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] sm:hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)]
                  ${active ? "border-primary/50 ring-1 ring-primary/20" : "hover:border-foreground/20"}
                `}
              >
                {/* Image Container - Responsive Height */}
                <div className="relative h-[220px] xs:h-[260px] sm:h-[300px] md:h-[280px] lg:h-[280px] w-full overflow-hidden">
                  <Image
                    src={service.imgUrl}
                    alt={service.name}
                    fill
                    className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  />

                  {/* Dynamic Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 xs:p-5">
                  <div className="transform transition-transform duration-500 group-hover:-translate-y-1 sm:group-hover:-translate-y-2">
                    <h3 className="text-lg xs:text-xl sm:text-2xl font-black mb-1 tracking-tighter uppercase text-white">
                      {service.name}
                    </h3>

                    <div className="flex items-center justify-between mt-1 sm:mt-2">
                      <div className="flex flex-col">
                        <span className="text-[8px] sm:text-[9px] font-bold text-white/60 uppercase tracking-widest leading-none sm:leading-normal">Starts</span>
                        <span className="text-sm sm:text-base md:text-lg font-black text-primary">
                          {service.price}
                        </span>
                      </div>

                      {/* Floating Small Button - Responsive scale */}
                      <div className={`
                         w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-500
                         ${active ? "bg-primary text-black" : "bg-white/10 text-white group-hover:bg-primary group-hover:text-black group-hover:scale-110"}
                       `}>
                        {active ? <Check size={12} className="sm:w-[14px] sm:h-[14px]" strokeWidth={3} /> : <ArrowRight size={12} className="sm:w-[14px] sm:h-[14px]" strokeWidth={3} />}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Active Indicator Bar */}
                <div className={`
                   absolute top-0 left-0 w-full h-1 bg-primary transform origin-left transition-transform duration-500
                   ${active ? "scale-x-100" : "scale-x-0"}
                 `} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}