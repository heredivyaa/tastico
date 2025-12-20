"use client";

import React from "react";
import Link from "next/link";
import { eventTypes } from "@/data/home-data";

export default function EventsSection() {
  return (
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-6 space-y-12">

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

        {/* EVENTS SCROLLER */}
        <div className="flex gap-6 overflow-x-auto px-1 py-4 scrollbar-hide">
          {eventTypes.map((event, index) => (
            <Link
              key={index}
              href={`/events/${event.name.replace(/\s/g, "-").toLowerCase()}`}
              className="flex-shrink-0 w-64 group"
            >
              <div className="
                bg-card
                rounded-2xl
                overflow-hidden
                border border-white/20
                shadow-md
                transition-all
                group-hover:-translate-y-1
                group-hover:shadow-2xl
              ">
                {/* IMAGE */}
                <div
                  className="h-44 bg-cover bg-center relative"
                  style={{ backgroundImage: `url(${event.image})` }}
                >
                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-black/30 flex items-end">
                    <div className="p-4 w-full">
                      <p className="text-lg font-bold text-white flex items-center gap-2">
                        <event.icon className="text-white" />
                        {event.name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
        