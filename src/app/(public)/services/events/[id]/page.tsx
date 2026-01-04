"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import axios from "axios";
import { Button } from "@/components/ui/button";

export default function EventDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function loadEvent() {
      try {
        const res = await axios.get(`/api/services/events/${id}`);
        setEvent(res.data);
      } catch (err) {
        console.error("Event load error", err);
      } finally {
        setLoading(false);
      }
    }

    loadEvent();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Loading event…
        </p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Event not found
        </p>
      </div>
    );
  }

  return (
  <section className="bg-primary py-4 ">
    <div className="max-w-5xl mx-auto p-4 space-y-4 bg-gray-100 rounded-2xl">

      {/* ================= HERO IMAGE ================= */}
      <div className="relative rounded-3xl overflow-hidden shadow-xl">
        <Image
          src={event.image?.url || "/placeholder.png"}
          alt={event.name}
          width={1200}
          height={500}
          unoptimized
          className="w-full h-[300px] md:h-[420px] object-cover"
        />

        {/* PRICE BADGE */}
        <div className="
          absolute bottom-4 right-4
          bg-primary text-primary-foreground
          px-4 py-2 rounded-xl
          text-lg font-bold shadow-lg
        ">
          ₹{event.price}
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="bg-card text-card-foreground rounded-3xl p-8 border border-white/20 shadow-lg space-y-6">

        {/* TITLE */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold">
            {event.name}
          </h1>
          <p className="text-muted-foreground">
            Perfectly curated event experience
          </p>
        </div>

        {/* DESCRIPTION */}
        {event.description && (
          <p className="text-muted-foreground leading-relaxed text-base">
            {event.description}
          </p>
        )}

        {/* FEATURES */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Feature label="Professional Staff" />
          <Feature label="Custom Setup" />
          <Feature label="Quality Service" />
          <Feature label="On-Time Delivery" />
        </div>
      </div>

      {/* ================= CTA ================= */}
      <div className="
        bg-card border border-white/20
        rounded-2xl p-6
        shadow-md
        flex flex-col sm:flex-row
        items-center justify-between
        gap-4
      ">
        <div>
          <p className="text-sm text-muted-foreground">
            Starting from
          </p>
          <p className="text-2xl font-bold text-primary">
            ₹{event.price}
          </p>
        </div>

        <Button size="lg" className="w-full sm:w-auto">
          Add to Cart
        </Button>
      </div>

    </div>
  </section>
);

}


function Feature({ label }: { label: string }) {
  return (
    <div className="bg-muted rounded-xl p-4 text-center text-sm font-medium">
      {label}
    </div>
  );
}
