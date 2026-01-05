"use client";

import React, { useRef, useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";



export interface Testimonial {
  name: string;
  feedback: string;
  photo: string;
}

export const testimonials: Testimonial[] = [
  { name: "Arjun S.", feedback: "The Chef and Waiter service for our anniversary was impeccable. Truly five-star dining at home!", photo: "/images/person.png" },
  { name: "Neha R.", feedback: "I booked a bartender for my house party. He was professional, quick, and made amazing cocktails. Highly recommend TOSTIFIY!", photo: "/images/person.png" },
  { name: "Gaurav P.", feedback: "Used the cleaner service after an event. The team was fast and thorough. Great value for money.", photo: "/images/person.png" },
];

// Testimonial Card
export const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <div className="flex-shrink-0 w-80 md:w-96">
    <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-100 min-h-[220px] flex flex-col justify-between">
      <p className="text-gray-700 italic mb-4 text-base md:text-lg">
        "{testimonial.feedback}"
      </p>
      <div className="flex items-center mt-3 pt-4 border-t border-gray-100">
        <div className="w-12 h-12 bg-gray-300 rounded-full mr-3 overflow-hidden">
          <div
            className="absolute inset-0 bg-full bg-center"
           
          />
        </div>
        <div>
          <p className="font-bold text-[#800020]">{testimonial.name}</p>
          <div className="flex text-yellow-500 text-sm">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          </div>
        </div>
      </div>
    </div>
  </div>
);


/* CONFIG */
const SCROLL_SPEED = 0.5; // pixels per frame

export default function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number;
    let currentScroll = 0;

    const animateScroll = () => {
      if (isHovered) {
        animationFrameId = requestAnimationFrame(animateScroll);
        return;
      }

      const singleSetWidth = container.scrollWidth / 2;
      currentScroll -= SCROLL_SPEED;

      if (currentScroll <= -singleSetWidth) {
        currentScroll = 0;
      }

      container.style.transform = `translateX(${currentScroll}px)`;
      animationFrameId = requestAnimationFrame(animateScroll);
    };

    animationFrameId = requestAnimationFrame(animateScroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  return (
    <section
      className="bg-primary py-24"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto px-1 sm:px-6 space-y-12">

        {/* ================= HEADING ================= */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary-foreground uppercase tracking-wide">
            Customer Stories
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Real experiences from customers who trusted TASTICO
            for their special moments.
          </p>
        </div>

        {/* ================= SLIDER ================= */}
        <div className="relative overflow-hidden">
          <div
            ref={containerRef}
            className="flex gap-8 w-max"
            style={{ willChange: "transform" }}
          >
            {/* ORIGINAL SET */}
            {testimonials.map((t, index) => (
              <div key={index} className="flex-shrink-0">
                <TestimonialCard testimonial={t} />
              </div>
            ))}

            {/* DUPLICATE SET (INFINITE LOOP) */}
            {testimonials.map((t, index) => (
              <div key={`dup-${index}`} className="flex-shrink-0">
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
