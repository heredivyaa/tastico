"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import axios from "axios";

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

  if (loading) return <p className="p-6">Loading...</p>;
  if (!event) return <p className="p-6">Event not found</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 bg-amber-50">
      <Image
        src={event.image?.url || "/placeholder.png"}
        alt={event.name}
        width={500}
        height={450}
        unoptimized
        className="rounded-xl object-cover"
      />

      <h1 className="text-3xl font-bold">{event.name}</h1>

      <p className="text-gray-600">
        Price: <span className="font-semibold">₹{event.price}</span>
      </p>

      {event.description && (
        <p className="text-gray-700">{event.description}</p>
      )}

      <button className="px-6 py-3 bg-black text-white rounded">
        Book this event
      </button>
    </div>
  );
}
