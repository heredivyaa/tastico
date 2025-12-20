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
    <section className="bg-primary py-24">
      <div className="max-w-4xl mx-auto rounded-2xl bg-gray-100 p-4 space-y-10">

        {/* ================= IMAGE ================= */}
        <div className="bg-card rounded-2xl overflow-hidden border border-white/20 shadow-lg">
          <Image
            src={event.image?.url || "/placeholder.png"}
            alt={event.name}
            width={900}
            height={500}
            unoptimized
            className="w-full object-cover"
          />
        </div>

        {/* ================= INFO ================= */}
        <div className="bg-card text-card-foreground rounded-2xl p-6 border border-white/20 shadow-sm space-y-4">
          <h1 className="text-3xl font-bold">
            {event.name}
          </h1>

          <p className="text-xl font-semibold text-primary">
            ₹{event.price}
          </p>

          {event.description && (
            <p className="text-muted-foreground leading-relaxed">
              {event.description}
            </p>
          )}
        </div>

        {/* ================= CTA ================= */}
        <div className="flex justify-end">
          <Button variant="primary" size="lg">
            Book This Event
          </Button>
        </div>

      </div>
    </section>
  );
}
