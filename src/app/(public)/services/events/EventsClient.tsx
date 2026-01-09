"use client";

import EventCard from "@/components/services/EventCard";
import useEvents from "@/hooks/services/event/useEvents";
import { Event } from "@/types/event";

export default function EventsPage() {
  const {
    data: events = [],
    isLoading,
    isError,
  } = useEvents();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Loading events…
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Failed to load events
      </div>
    );
  }

  return (
    <section className="bg-primary py-8 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 space-y-6">

        {/* HEADER */}
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-primary-foreground">
            Events
          </h1>
          <p className="text-primary-foreground/70 max-w-2xl">
            Discover curated event packages designed for celebrations,
            corporate gatherings, and special occasions.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {events.map((event: Event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {!events.length && (
          <p className="text-center text-primary-foreground/70">
            No events available at the moment
          </p>
        )}
      </div>
    </section>
  );
}
