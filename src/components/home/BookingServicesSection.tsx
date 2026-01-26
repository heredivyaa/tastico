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
    <section className="bg-background py-24 relative overflow-hidden">
      {/* ACCENT BLOBS */}
      <div className="absolute top-0 -left-20 w-72 h-72 bg-primary/15 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 -right-20 w-72 h-72 bg-primary/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-foreground mb-6 tracking-tighter">
            BOOK THE <span className="text-primary">SERVICE</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            From gourmet dinners to daily assistance—select the experts you need.
            We handle the staff and the ingredients.
          </p>
        </div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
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
                  rounded-[2rem] p-8
                  bg-card/80 backdrop-blur-sm
                  border-2 transition-all duration-300
                  flex flex-col items-center
                  hover:-translate-y-2
                  ${
                    active
                      ? "border-primary shadow-[0_0_30px_oklch(0.58_0.18_20_/_0.35)]"
                      : "border-border hover:border-primary/40"
                  }
                `}
              >
                {/* ICON */}
                <div
                  className={`
                    mb-6 p-4 rounded-2xl transition-colors
                    ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                    }
                  `}
                >
                  <Icon size={32} />
                </div>

                {/* NAME */}
                <h3 className="font-bold text-xl text-foreground mb-2 uppercase tracking-tight">
                  {service.name}
                </h3>

                {/* PRICE */}
                <div className="flex flex-col items-center">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">
                    Starts At
                  </p>
                  <p className="text-lg font-black text-primary transition-colors">
                    {service.price}
                  </p>
                </div>

                {/* ACTIVE DOT */}
                {active && (
                  <div className="absolute top-4 right-4 h-3 w-3 bg-primary rounded-full animate-pulse" />
                )}

                {/* ARROW */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="text-muted-foreground w-5 h-5" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
