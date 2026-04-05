"use client";

import { useRouter } from "next/navigation";
import { BookingStatusColor } from "@/components/shared/BookingStatusColor";
import { formatServiceCategory } from "@/lib/formatServiceCategory";

const formatDate = (date: string | Date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatTime = (date: string | Date) =>
  new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

export default function BookingMobileCards({ data }: { data: any[] }) {
  const router = useRouter();

  return (
    <div className="md:hidden space-y-4">
      {data.map((b) => {
        const isAssigned = b.bookingPartners?.length > 0;

        return (
          <div
            key={b.id}
            onClick={() => router.push(`/admin/booking/${b.id}`)}
            className="cursor-pointer bg-card border rounded-xl p-4 space-y-2 hover:bg-muted/50 transition"
          >
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">{b.customer.user.name}</p>
                <p className="text-xs text-muted-foreground">
                  {b.customer.user.phone}
                </p>
              </div>

              <span
                className={`text-xs px-2 py-1 rounded ${BookingStatusColor(b.status)}`}
              >
                {b.status}
              </span>
            </div>

            <p className="text-sm text-muted-foreground">
              {formatDate(b.bookingDate)} • {formatTime(b.startTime)}
            </p>

            <p className="text-sm flex items-center gap-1">
              <span className="font-medium">Booking ID:</span>
              <span className="font-mono font-bold">{b.id.slice(-5).toUpperCase()}</span>
            </p>

            <p className="text-sm">
              <span className="font-medium">Service:</span>{" "}
              {formatServiceCategory(b.serviceCategory)}
            </p>

            <p className="text-sm">
              <span className="font-medium">Amount:</span> ₹{b.totalAmount}
            </p>

            <span
              className={`inline-block text-xs px-2 py-1 rounded ${
                isAssigned
                  ? "bg-success-500/15 text-success-500"
                  : "bg-error-500/15 text-error-500"
              }`}
            >
              Assigned: {isAssigned ? "Yes" : "No"}
            </span>
          </div>
        );
      })}
    </div>
  );
}
