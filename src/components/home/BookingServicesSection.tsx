"use client";

import React from "react";
import { ChefHat } from "lucide-react";
import { FaGlassMartini, FaUserTie } from "react-icons/fa";
import { GiCook, GiVacuumCleaner } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import { toggleServiceCategory, ServiceCategory } from "@/store/booking/booking.slice";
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
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-1 md:px-6">

        {/* HEADING */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-primary-foreground mb-6 uppercase tracking-wide">
          Book The Service
        </h2>

        <p className="text-center text-lg text-primary-foreground/80 mb-14 max-w-3xl mx-auto">
          Select a service to begin your personalized booking journey —
          choose event, date, guests, and menu with ease.
        </p>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-6xl mx-auto">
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
                  bg-card text-card-foreground
                  rounded-2xl p-6
                  border
                  text-center
                  cursor-pointer
                  transition-all
                  hover:-translate-y-1
                  hover:shadow-2xl
                  ${
                    active
                      ? "border-primary ring-2 ring-primary"
                      : "border-white/20"
                  }
                `}
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <Icon className="text-primary text-2xl" />
                  </div>
                </div>

                <h3 className="font-semibold text-lg mb-1">
                  {service.name}
                </h3>

                <p className="text-sm text-muted-foreground">
                  Starting at {service.price}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
