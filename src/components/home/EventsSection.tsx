"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";

import { useEventList } from "@/hooks/admin/event/useEventList";
import { Spinner } from "../ui/spinner";

export default function EventsSection() {
  const { data, isLoading, isError } = useEventList();

  const events = data ?? [];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-48">
        <Spinner size={40} />
      </div>
    );
  }

  if (isError || !events.length) {
    return null;
  }

  return (
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-1 ms:px-6 space-y-12">

        {/* HEADING */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary-foreground uppercase tracking-wide">
            Plan Your Perfect Event
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            From intimate celebrations to grand occasions — we handle every
            detail with elegance and care.
          </p>
        </div>

        {/* EVENTS SWIPER */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          slidesPerView={1.2}
          loop
          speed={6000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            1024: { slidesPerView: 4.2 },
          }}
        >
          {events.map((event: any) => (
            <SwiperSlide key={event.id}>
              <Link
                href={`/services/events/${event.id}`}
                className="block group"
              >
                <div
                  className="
                    bg-card
                    rounded-2xl
                    overflow-hidden
                    border border-white/20
                    shadow-md
                    transition-all
                    group-hover:-translate-y-1
                    group-hover:shadow-2xl
                  "
                >
                  {/* IMAGE */}
                  {/* IMAGE */}
                  <div
                    className="
                            h-28          /* 📱 Mobile: smaller height */
                            sm:h-36       /* 📲 Small screens */
                            md:h-44       /* 💻 Tablet & above (current size) */
                            bg-cover
                            bg-center
                            relative
                          "
                    style={{
                      backgroundImage: `url(${event.image?.url || '/event.jpg'})`,
                    }}
                  >

                    {/* OVERLAY */}
                    <div className="absolute inset-0 bg-black/30 flex items-end">
                      <div className="p-4 w-full">
                        <p className="text-lg font-bold text-white">
                          {event.name}
                        </p>
                        <p className="text-sm text-white/80">
                          ₹{event.price}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}
