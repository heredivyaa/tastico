"use client";

import EventCard from "@/components/services/EventCard";
import useEvents from "@/hooks/services/event/useEvents";
import { Event } from "@/types/event";
import { Spinner } from "@/components/ui/spinner";

export default function EventsPage() {
  const {
    data: events = [],
    isLoading,
    isError,
  } = useEvents();

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-destructive text-lg">
          Failed to load events
        </p>
      </div>
    );
  }

  return (
    <section className="bg-background py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 space-y-8">

        {/* ================= HEADER ================= */}
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-foreground">
            Events
          </h1>

          <p className="text-muted-foreground max-w-2xl">
            Discover curated event packages designed for celebrations,
            corporate gatherings, and special occasions.
          </p>
        </div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {events.map((event: Event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {/* ================= EMPTY ================= */}
        {!events.length && (
          <p className="text-center text-muted-foreground pt-10">
            No events available at the moment
          </p>
        )}
      </div>
    </section>
  );
}
