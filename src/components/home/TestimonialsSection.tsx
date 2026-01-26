"use client";

import React, { useRef, useEffect, useState } from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

export interface Testimonial {
  name: string;
  feedback: string;
  photo: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Arjun S.",
    feedback:
      "The Chef and Waiter service for our anniversary was impeccable. Truly five-star dining at home!",
    photo: "https://i.pravatar.cc/150?u=arjun",
  },
  {
    name: "Neha R.",
    feedback:
      "I booked a bartender for my house party. He was professional, quick, and made amazing cocktails.",
    photo: "https://i.pravatar.cc/150?u=neha",
  },
  {
    name: "Gaurav P.",
    feedback:
      "Used the cleaner service after an event. The team was fast and thorough. Great value for money.",
    photo: "https://i.pravatar.cc/150?u=gaurav",
  },
];

/* ================= CARD ================= */

export const TestimonialCard = ({
  testimonial,
}: {
  testimonial: Testimonial;
}) => (
  <div className="flex-shrink-0 w-[350px] md:w-[450px] group">
    <div
      className="
        bg-card/70 backdrop-blur-xl
        p-8 rounded-[2.5rem]
        border border-border
        min-h-[250px]
        flex flex-col justify-between
        transition-all duration-500
        group-hover:bg-card
        group-hover:border-ring/40
      "
    >
      <div className="relative">
        <FaQuoteLeft className="text-primary/20 text-4xl absolute -top-4 -left-2" />
        <p className="text-muted-foreground italic mb-6 text-lg leading-relaxed relative z-10">
          {testimonial.feedback}
        </p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-6 border-t border-border/60">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full ring-2 ring-primary/40 p-0.5">
            <img
              src={testimonial.photo}
              alt={testimonial.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>

          <div>
            <p className="font-black text-foreground text-lg uppercase tracking-tight">
              {testimonial.name}
            </p>

            <div className="flex text-primary text-xs gap-1">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
          </div>
        </div>

        <div className="px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
          <span className="text-[10px] font-black text-primary uppercase tracking-widest">
            Verified Host
          </span>
        </div>
      </div>
    </div>
  </div>
);

/* ================= MARQUEE ================= */

const SCROLL_SPEED = 0.6;

export default function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let frame: number;
    let currentScroll = 0;

    const animate = () => {
      if (!isHovered) {
        const width = container.scrollWidth / 2;
        currentScroll -= SCROLL_SPEED;
        if (currentScroll <= -width) currentScroll = 0;
        container.style.transform = `translateX(${currentScroll}px)`;
      }
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isHovered]);

  return (
    <section
      className="bg-background py-24 border-t border-border overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-[1440px] mx-auto space-y-20">
        {/* Heading */}
        <div className="text-center space-y-6 px-6">
          <h2 className="text-5xl md:text-7xl font-black text-foreground uppercase tracking-tighter leading-none">
            TRUSTED BY <span className="text-primary">ELITE</span> HOSTS.
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-xl font-medium italic">
            “The difference between a party and an experience is Tastico.”
          </p>
        </div>

        {/* Marquee */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-20" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-20" />

          <div
            ref={containerRef}
            className="flex gap-8 w-max px-4"
            style={{ willChange: "transform" }}
          >
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} testimonial={t} />
            ))}
            {testimonials.map((t, i) => (
              <TestimonialCard key={`dup-${i}`} testimonial={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
