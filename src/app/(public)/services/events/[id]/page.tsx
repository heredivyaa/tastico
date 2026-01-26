"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { setBookingField } from "@/store/booking/booking.slice";
import useEvent from "@/hooks/services/event/useEvent";

export default function EventDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const dispatch = useDispatch();
  const router = useRouter();

  const {
    data: event,
    isLoading,
    isError,
  } = useEvent(id);

  /* ---------- LOADING ---------- */
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-lg animate-pulse">
          Loading event…
        </p>
      </div>
    );
  }

  /* ---------- ERROR ---------- */
  if (isError || !event) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-lg">
          Event not found
        </p>
      </div>
    );
  }

  return (
    <section className="bg-background py-4">
      <div className="max-w-5xl mx-auto p-2 bg-white rounded-2xl space-y-4">

        {/* ================= HERO IMAGE ================= */}
        <div className="relative rounded-3xl overflow-hidden shadow-lg border border-border">
          <Image
            src={event.image?.url || "/placeholder.png"}
            alt={event.name}
            width={1200}
            height={500}
            unoptimized
            className="w-full h-[280px] md:h-[420px] object-cover"
          />

          {/* PRICE BADGE */}
          <div className="
            absolute bottom-4 right-4
            bg-primary text-primary-foreground
            px-5 py-2 rounded-xl
            text-lg font-black
            shadow-xl
          ">
            ₹{event.price}
          </div>
        </div>

        {/* ================= CONTENT CARD ================= */}
        <div className="bg-card border border-border rounded-3xl p-8 shadow-sm space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              {event.name}
            </h1>
            <p className="text-muted-foreground mt-1">
              Perfectly curated event experience
            </p>
          </div>

          {event.description && (
            <p className="text-muted-foreground leading-relaxed">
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
          bg-card border border-border
          rounded-2xl p-6
          shadow-sm
          flex flex-col sm:flex-row
          items-center justify-between gap-4
        ">
          <div>
            <p className="text-sm text-muted-foreground">
              Starting from
            </p>
            <p className="text-2xl font-bold text-primary">
              ₹{event.price}
            </p>
          </div>

          <Button
            size="lg"
            className="px-10"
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

/* ================= FEATURE CHIP ================= */

function Feature({ label }: { label: string }) {
  return (
    <div className="
      bg-muted
      border border-border
      rounded-xl p-4
      text-center
      text-sm font-medium
      text-foreground
    ">
      {label}
    </div>
  );
}
