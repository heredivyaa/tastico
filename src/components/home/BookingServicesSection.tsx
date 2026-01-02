"use client";

import React from "react";
import { ChefHat } from "lucide-react";
import { FaGlassMartini, FaUserTie } from "react-icons/fa";
import { GiCook, GiVacuumCleaner } from "react-icons/gi";


type Service = {
  name: string;
  price: string;
  icon: React.ElementType;
};
    
const services: Service[] = [
  { name: "Chef", price: "₹3500+", icon: ChefHat },
  { name: "Cook", price: "₹2000+", icon: GiCook },
  { name: "Bartender", price: "₹1800+", icon: FaGlassMartini },
  { name: "Waiter", price: "₹1200+", icon: FaUserTie },
  { name: "Cleaner", price: "₹1000+", icon: GiVacuumCleaner },
];

export default function BookingServicesSection() {
  return (
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-1 ms:px-6">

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

            return (
              <div
                key={service.name}
                className="
                  bg-card text-card-foreground
                  rounded-2xl p-6
                  border border-white/20
                  text-center
                  cursor-pointer
                  transition-all
                  hover:-translate-y-1
                  hover:shadow-2xl
                "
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
