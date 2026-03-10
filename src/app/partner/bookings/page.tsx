"use client";

import { BookingStatusColor } from "@/components/shared/BookingStatusColor";
import { Spinner } from "@/components/ui/spinner";
import { usePartnerBookings } from "@/hooks/partner/usePartnerBookings";
import { MapPin } from "lucide-react";
import { useRouter } from "next/navigation";



export default function PartnerBookingsPage() {
  const { data = [], isLoading } = usePartnerBookings();
  const router = useRouter();

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-1 sm:mx-auto space-y-6 card">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Bookings</h1>

        <span className="text-sm text-muted-foreground">
          Total: {data.length}
        </span>
      </div>

      {/* Empty State */}
      {data.length === 0 && (
        <div className="bg-background rounded-xl p-10 text-center text-muted-foreground">
          No bookings assigned yet
        </div>
      )}

      {/* Booking Cards */}
      <div className="space-y-4">
        {data.map((b: any) => {
          const showPhone = (() => {
            if (!b?.startTime) return false;

            const startTime = new Date(b.startTime).getTime();
            const threeHoursBefore = startTime - 3 * 60 * 60 * 1000;
            return Date.now() >= threeHoursBefore;
          })();

          return (
            <div className="group card hover:shadow-md transition cursor-pointer" onClick={() => router.push(`/partner/bookings/details/${b.id}`)}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                {/* Left */}
                <div className="space-y-1">
                  <div className="flex gap-2 items-center">
                    <p className="text-lg font-semibold text-foreground">
                      {b?.customer?.user?.name ?? "Unknown Customer"}
                    </p>

                    <a
                      href={
                        b?.latitude && b?.longitude
                          ? `https://www.google.com/maps?q=${b.latitude},${b.longitude}`
                          : "#"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-green-600 flex font-bold items-center gap-1 hover:text-green-800"
                    >
                      <MapPin size={14} />
                      {b?.city?.name ?? "Unknown City"}
                    </a>

                  </div>

                  <p className="text-sm text-muted-foreground">
                    📞{" "}
                    {showPhone
                      ? b?.customer?.user?.phone ?? "N/A"
                      : "Booking se 3 ghante pehle dikhaya jayega"}
                  </p>
                </div>

                {/* Middle */}
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>
                    {b?.startTime
                      ? new Date(b.startTime).toLocaleString()
                      : "—"}
                  </p>

                  <p>
                    Booking ID:{" "}
                    <span className="font-medium">
                      {b.id.slice(0, 8)}
                    </span>
                  </p>
                </div>

                {/* Right */}
                <div className="flex flex-col items-start sm:items-end gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${BookingStatusColor(b.status)}`}>
                    {b.status.replaceAll("_", " ")}
                  </span>

                  <p className="text-lg font-bold text-foreground">
                    Settle Amount: ₹{b.settleAmount}
                  </p>
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
