"use client";

import React from "react";
import { ChefHat, ArrowRight, Mic } from "lucide-react";
import { FaGlassMartini, FaUserTie } from "react-icons/fa";
import { GiCook, GiVacuumCleaner } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import {
  toggleServiceCategory,
  ServiceCategory,
} from "@/store/booking/booking.slice";
import { RootState } from "@/store";

type Service = {
  name: string;
  price: string;
  icon: React.ElementType;
  value: ServiceCategory;
};

const services: Service[] = [
  { name: "Chef", price: "₹499+", icon: ChefHat, value: "CHEF" },
  { name: "Cook", price: "₹399+", icon: GiCook, value: "COOK" },
  { name: "Bartender", price: "₹499+", icon: FaGlassMartini, value: "BARTENDER" },
  { name: "Waiter", price: "₹499+", icon: FaUserTie, value: "WAITER" },
  { name: "Cleaner", price: "₹499+", icon: GiVacuumCleaner, value: "CLEANER" },
  { name: "Singer", price: "₹3999+", icon: Mic, value: "SINGER" },
];

export default function BookingServicesSection() {
  const dispatch = useDispatch();
  const router = useRouter();

  const selectedServices = useSelector(
    (state: RootState) => state.booking.serviceCategory
  );

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      
      {/* Background blobs */}
      <div className="absolute top-0 -left-20 w-96 h-96 rounded-full blur-[140px] opacity-50" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-primary/15 rounded-full blur-[140px] opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-foreground mb-6 tracking-tighter italic uppercase">
            BOOK THE <span className="text-primary not-italic">SERVICE</span>
          </h2>

          <p className="text-sm sm:text-base md:text-xl text-muted-foreground max-w-xl mx-auto font-medium leading-relaxed">
            From gourmet dinners to daily assistance—select the experts you need.
            <span className="block mt-2 font-bold text-foreground/80">
              We handle the staff and the ingredients.
            </span>
          </p>
        </div>

        {/* ================= RESPONSIVE GRID ================= */}
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-4 lg:grid-cols-5 gap-1.5 sm:gap-2 md:gap-6">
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
                  rounded-lg sm:rounded-xl p-1.5 sm:p-2 md:p-5
                  bg-card/50 backdrop-blur-xl
                  border-2 transition-all duration-500 ease-out
                  flex flex-col items-center text-center
                  hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20
                  ${active
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border hover:border-primary/50"}
                `}
              >
                {/* ICON */}
                <div
                  className={`
                    mb-2 sm:mb-3 md:mb-4 p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl transition-all duration-300
                    ${active
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-primary group-hover:bg-primary group-hover:text-primary-foreground"}
                  `}
                >
                  <Icon size={18} className="sm:w-6 sm:h-6 md:w-8 md:h-8" />
                </div>

                {/* TITLE */}
                <h3 className="font-bold text-xs sm:text-sm md:text-lg text-foreground uppercase tracking-tight leading-none">
                  {service.name}
                </h3>

                {/* PRICE */}
                <p className="text-[9px] sm:text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-widest mt-0.5 sm:mt-1">
                  Starting At
                </p>
                <p className="text-xs sm:text-sm md:text-xl font-black text-primary">
                  {service.price}
                </p>

                {/* ACTIVE DOT */}
                {active && (
                  <div className="absolute top-3 right-3 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                  </div>
                )}

                {/* HOVER BUTTON (Desktop Only) */}
                <div className="hidden md:flex mt-4 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex items-center gap-2 bg-primary text-primary-foreground px-3 py-1.5 rounded-lg font-bold text-xs">
                    BOOK <ArrowRight className="w-3 h-3" />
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