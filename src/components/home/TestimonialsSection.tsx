"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

import "swiper/css";
import "swiper/css/autoplay";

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
  {
    name: "Gaurav P.",
    feedback:
      "Used the cleaner service after an event. The team was fast and thorough. Great value for money.",
    photo: "https://i.pravatar.cc/150?u=gaurav",
  },
  {
    name: "Gaurav P.",
    feedback:
      "Used the cleaner service after an event. The team was fast and thorough. Great value for money.",
    photo: "https://i.pravatar.cc/150?u=gaurav",
  },
  {
    name: "Gaurav P.",
    feedback:
      "Used the cleaner service after an event. The team was fast and thorough. Great value for money.",
    photo: "https://i.pravatar.cc/150?u=gaurav",
  },
  {
    name: "Gaurav P.",
    feedback:
      "Used the cleaner service after an event. The team was fast and thorough. Great value for money.",
    photo: "https://i.pravatar.cc/150?u=gaurav",
  },
  {
    name: "Gaurav P.",
    feedback:
      "Used the cleaner service after an event. The team was fast and thorough. Great value for money.",
    photo: "https://i.pravatar.cc/150?u=gaurav",
  },
  {
    name: "Gaurav P.",
    feedback:
      "Used the cleaner service after an event. The team was fast and thorough. Great value for money.",
    photo: "https://i.pravatar.cc/150?u=gaurav",
  },
];

/* ================= CARD ================= */

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="h-full group">
      <div
        className="
          h-full
          glass-card
          p-6 sm:p-8
          rounded-2xl
          border-2 border-border
          flex flex-col justify-between
          transition-all duration-500
          hover:bg-card
          hover:border-primary/60
          hover:-translate-y-2
          hover:shadow-2xl
          hover:shadow-primary/20
          card-interactive
        "
      >
        {/* Enhanced FEEDBACK with glow effect */}
        <div className="relative">
          <div className="absolute -top-3 -left-1">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 blur-lg rounded-full" />
              <FaQuoteLeft className="relative text-primary/40 text-3xl" />
            </div>
          </div>
          <p className="text-muted-foreground italic text-base sm:text-lg leading-relaxed group-hover:text-foreground transition-colors duration-300">
            {testimonial.feedback}
          </p>
        </div>

        {/* FOOTER */}
        <div className="mt-6 pt-4 border-t border-border/60 group-hover:border-primary/40 transition-colors duration-300 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full ring-2 ring-primary/40 group-hover:ring-primary group-hover:ring-4 transition-all duration-300 p-0.5">
              <img
                src={testimonial.photo}
                alt={testimonial.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>

            <div>
              <p className="font-bold text-foreground text-sm uppercase tracking-tight">
                {testimonial.name}
              </p>
              <div className="flex text-primary text-xs gap-1">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
            </div>
          </div>

          <span className="hidden sm:inline-block px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 shadow-lg group-hover:shadow-primary/30">
            <span className="text-[10px] font-black uppercase tracking-widest">
              Verified
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/* ================= SECTION ================= */

export default function TestimonialsSection() {
  return (
    <section className="bg-background py-24 border-t border-border relative overflow-hidden animate-on-scroll">
      {/* Animated background gradients - OPTIMIZED */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 blur-[64px] rounded-full animate-float bg-blob-optimized" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 blur-[64px] rounded-full animate-float bg-blob-optimized" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-16">
        {/* Enhanced HEADER with gradient accents */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 glass-card-light border border-primary/20 px-3 py-1.5 rounded-full backdrop-blur-md hover-glow mb-2">
              <FaStar className="w-3.5 h-3.5 text-primary animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/70">
                Customer Reviews
              </span>
            </div>
            <h2 className="text-foreground text-3xl md:text-5xl font-extrabold leading-none tracking-wide uppercase">
              <span className="relative inline-block">
                <span className="gradient-text-shine">TOP RATED</span>
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent blur-sm" />
              </span>
              <br />
              <span className="gradient-text-shine">BY HOSTS</span>
            </h2>

            <p className="text-muted-foreground max-w-lg text-lg leading-relaxed">
              Real experiences from people who turned moments into memories with Tastico.
            </p>
          </div>

          <div className="hidden md:block text-right glass-card p-6 rounded-2xl border border-primary/20 hover-lift">
            <p className="text-primary font-black text-4xl leading-none bg-gradient-to-br from-primary to-primary/70 bg-clip-text text-transparent">
              {testimonials.length}
            </p>
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mt-2">
              Testimonials
            </p>
          </div>
        </div>

        {/* SLIDER (same width + behavior as Cities) */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          slidesPerView={1.2}
          loop
          speed={4000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: { slidesPerView: 1.8 },
            768: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3.2 },
          }}
          className="pb-6"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <TestimonialCard testimonial={t} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
