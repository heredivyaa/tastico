"use client";

import React, { useRef, useEffect, useState } from "react";
import { testimonials, TestimonialCard } from "@/data/home-data";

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
