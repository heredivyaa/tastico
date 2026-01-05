"use client";

import Link from "next/link";
import Image from "next/image";

type EventCardProps = {
  event: {
    id: string;
    name: string;
    price: number;
    description?: string | null;
    image?: {
      url?: string | null;
    } | null;
  };
};

const EventCard = ({ event }: EventCardProps) => {
  return (
    <Link
      href={`/services/events/${event.id}`}
      className="
        bg-card text-card-foreground
        rounded-2xl p-5
        border border-white/20
        transition-all
        hover:-translate-y-1
        hover:shadow-2xl
        flex flex-col gap-3
      "
    >
      <div className="relative w-full h-36 rounded-xl overflow-hidden">
        <Image
          src={event.image?.url || "/placeholder.png"}
          alt={event.name}
          fill
          unoptimized
          className="object-cover"
        />
      </div>

      <div className="space-y-1">
        <h3 className="font-semibold text-lg line-clamp-1">
          {event.name}
        </h3>

        <p className="text-primary font-semibold">
          ₹{event.price}
        </p>

        {event.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {event.description}
          </p>
        )}
      </div>
    </Link>
  );
};

export default EventCard;
