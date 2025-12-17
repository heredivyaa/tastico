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

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-bold">Events</h1>

      <div className="grid md:grid-cols-4 gap-6">
        {events.map((e) => (
          <Link
            key={e.id}
            href={`/services/events/${e.id}`}
            className="border rounded-xl p-4 hover:shadow"
          >
            <Image
              src={e.image?.url || "/placeholder.png"}
              alt={e.name}
              width={300}
              height={200}
              unoptimized
              className="rounded h-32 w-full object-cover"
            />

            <h3 className="mt-2 font-semibold">{e.name}</h3>
            <p className="text-sm">₹{e.price}</p>

            {e.description && (
              <p className="text-xs text-gray-500 line-clamp-2">
                {e.description}
              </p>
            )}
          </Link>
        ))}
      </div>

      {!events.length && (
        <p className="text-center text-gray-500">
          No events available
        </p>
      )}
    </div>
  );
}
