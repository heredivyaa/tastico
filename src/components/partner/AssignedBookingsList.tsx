"use client";

import Link from "next/link";
import { CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingStatusColor } from "@/components/shared/BookingStatusColor";
import { useRouter } from "next/navigation";
import { formatServiceCategory } from "@/lib/formatServiceCategory";

interface Props {
  bookings: any[];              // Booking[]
  onSelectBooking: (booking: any) => void;
}

export default function AssignedBookingsList({
  bookings,
  onSelectBooking,
}: Props) {
  const router = useRouter();

  return (
    <div className="card lg:col-span-2">
      <div className="flex items-center mb-2 justify-between">
        <h4 className="mb-4 flex items-center gap-1 font-semibold">
          <CalendarClock className="h-5 w-5 text-primary" />
          Assigned Bookings
        </h4>

        <Button onClick={() => router.push("/partner/bookings")}>
          View All Bookings
        </Button>
      </div>

      {bookings.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No pending bookings
        </p>
      )}

      <div className="space-y-2">
        {bookings.map((b: any) => (
          <div
            key={b.id}
            onClick={() => onSelectBooking(b)}
            className="flex justify-between items-center p-2 border rounded-lg
                       hover:bg-muted/40 cursor-pointer"
          >
            {/* LEFT */}
            <div>
              <p className="font-semibold">
                {b.customer?.user?.name ?? "Unknown Customer"}
              </p>

              <p className="text-xs text-muted-foreground mt-1">
                {new Date(b.startTime).toLocaleString()}{" "}
                to{" "}
                {new Date(b.endTime).toLocaleString()}
              </p>

              <p className="text-xs text-muted-foreground">
                Service: {formatServiceCategory(b.serviceCategory)}
              </p>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col items-end gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${BookingStatusColor(
                  b.status
                )}`}
              >
                {b.status.replaceAll("_", " ")}
              </span>

              <Link
                href={`/partner/bookings/details/${b.id}`}
                onClick={(e) => e.stopPropagation()}
              >
                <button className="btn btn-ghost text-primary">
                  Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
