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
    <div className="h-full">
      <div
        className="
          h-full
          bg-card/70 backdrop-blur-xl
          p-6 sm:p-8
          rounded-2xl
          border border-border
          flex flex-col justify-between
          transition-all duration-500
          hover:bg-card
          hover:border-primary/40
        "
      >
        {/* FEEDBACK */}
        <div className="relative">
          <FaQuoteLeft className="text-primary/20 text-3xl absolute -top-3 -left-1" />
          <p className="text-muted-foreground italic text-base sm:text-lg leading-relaxed">
            {testimonial.feedback}
          </p>
        </div>

        {/* FOOTER */}
        <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full ring-2 ring-primary/40 p-0.5">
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

          <span className="hidden sm:inline-block px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
            <span className="text-[10px] font-black text-primary uppercase tracking-widest">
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
    <section className="bg-background py-24 border-t border-border">
      <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-16">
        {/* HEADER (same visual rhythm as Cities) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <h2 className="text-foreground text-3xl md:text-4xl font-black leading-none tracking-tighter">
              TOP RATED PROFESSIONALS (Trust Builder)
              <br />
              BY HOSTS.
            </h2>

            <p className="text-muted-foreground max-w-lg text-lg">
              Real experiences from people who turned moments into memories with Tastico.
            </p>
          </div>

          <div className="hidden md:block text-right">
            <p className="text-primary font-black text-4xl leading-none">
              {testimonials.length}
            </p>
            <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest">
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
