"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(`/services/events/${event.id}`)}
      className="
        border border-border
        rounded-xl p-3
        bg-card text-card-foreground
        flex flex-col gap-2
        transition
        hover:shadow-md
      "
    >
      <div className="relative w-full h-24 sm:h-32 md:h-36 rounded-lg sm:rounded-xl overflow-hidden">
        <Image
          src={event.image?.url || '/event.jpg'}
          alt={event.name}
          fill
          unoptimized
          className="object-cover"
        />
      </div>

      <div className="space-y-0.5 sm:space-y-1">
        <h3 className="font-semibold text-sm sm:text-base md:text-lg line-clamp-2">
          {event.name}
        </h3>

        <p className="text-primary font-semibold text-sm sm:text-base">
          ₹{event.price}
        </p>

        {event.description && (
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">
            {event.description}
          </p>
        )}
      </div>
    </div>
  );
};

export default EventCard;
