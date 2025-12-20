"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";

export default function EventsClient() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadEvents() {
      try {
        const res = await axios.get("/api/services/events/list");
        setEvents(res.data.events ?? []);
      } catch (err) {
        console.error("Event list error", err);
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Loading events…
        </p>
      </div>
    );
  }

  return (
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-6 space-y-12">

        {/* ================= HEADER ================= */}
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-primary-foreground">
            Events
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl">
            Discover curated event packages designed for celebrations,
            corporate gatherings, and special occasions.
          </p>
        </div>

        {/* ================= GRID ================= */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {events.map((e) => (
            <Link
              key={e.id}
              href={`/services/events/${e.id}`}
              className="
                bg-card text-card-foreground
                rounded-2xl p-5
                border border-white/20
                transition-all
                hover:-translate-y-1
                hover:shadow-2xl
              "
            >
              <Image
                src={e.image?.url || "/placeholder.png"}
                alt={e.name}
                width={400}
                height={250}
                unoptimized
                className="rounded-xl h-36 w-full object-cover"
              />

              <div className="mt-4 space-y-1">
                <h3 className="font-semibold text-lg">
                  {e.name}
                </h3>

                <p className="text-primary font-semibold">
                  ₹{e.price}
                </p>

                {e.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {e.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* ================= EMPTY STATE ================= */}
        {!events.length && (
          <p className="text-center text-primary-foreground/70">
            No events available at the moment
          </p>
        )}

      </div>
    </section>
  );
}
