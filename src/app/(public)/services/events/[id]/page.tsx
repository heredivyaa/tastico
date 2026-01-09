"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { setBookingField } from "@/store/booking/booking.slice";
import { useQuery } from "@tanstack/react-query";

export default function EventDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const dispatch = useDispatch();
  const router = useRouter();

  const {
    data: event,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["event", id],
    queryFn: async () => {
      const res = await axios.get(`/api/services/events/${id}`);
      return res.data;
    },
    enabled: !!id,
  });

  /* ---------- LOADING ---------- */
  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Loading event…
        </p>
      </div>
    );
  }

  /* ---------- ERROR ---------- */
  if (isError || !event) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Event not found
        </p>
      </div>
    );
  }

  return (
    <section className="bg-primary py-4">
      <div className="max-w-5xl mx-auto p-4 space-y-4 bg-gray-100 rounded-2xl">

        {/* HERO IMAGE */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl">
          <Image
            src={event.image?.url || "/placeholder.png"}
            alt={event.name}
            width={1200}
            height={500}
            unoptimized
            className="w-full h-[300px] md:h-[420px] object-cover"
          />

          <div className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-lg font-bold shadow-lg">
            ₹{event.price}
          </div>
        </div>

        {/* CONTENT */}
        <div className="bg-card rounded-3xl p-8 shadow-lg space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">
              {event.name}
            </h1>
            <p className="text-muted-foreground">
              Perfectly curated event experience
            </p>
          </div>

          {event.description && (
            <p className="text-muted-foreground">
              {event.description}
            </p>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Feature label="Professional Staff" />
            <Feature label="Custom Setup" />
            <Feature label="Quality Service" />
            <Feature label="On-Time Delivery" />
          </div>
        </div>

        {/* CTA */}
        <div className="bg-card rounded-2xl p-6 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Starting from</p>
            <p className="text-2xl font-bold text-primary">
              ₹{event.price}
            </p>
          </div>

          <Button
            size="lg"
            onClick={() => {
              dispatch(
                setBookingField({
                  key: "eventTypeId",
                  value: event.id,
                })
              );
              router.push("/user/booking/create");
            }}
          >
            Book Event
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
