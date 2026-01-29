"use client";

import Link from "next/link";
import { CalendarClock } from "lucide-react";
import { useState, useMemo } from "react";

import EarningsChart from "@/components/partner/EarningsChart";
import JobsBarChart from "@/components/partner/JobsBarChart";
import NotificationsPanel from "@/components/partner/NotificationsPanel";
import BookingTimeline from "@/components/partner/BookingTimeline";
import OtpVerifyModal from "@/components/partner/OtpVerifyModal";
import { useAssignedBookings } from "@/hooks/partner/useAssignedBookings";
import { usePartnerNotifications } from "@/hooks/partner/usePartnerNotifications";
import { BookingStatusColor } from "@/components/shared/BookingStatusColor";

export default function PartnerDashboardPage() {
  const { data: bookings = [], isLoading } = useAssignedBookings();
  const { data: notifications = [] } = usePartnerNotifications();

  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  const [otpBooking, setOtpBooking] = useState<any | null>(null);

  const today = new Date();

  /* ---------- STATS ---------- */
  const todayCount = useMemo(() => {
    return bookings.filter((b: any) => {
      const d = new Date(b.bookingDate);
      return (
        d.getDate() === today.getDate() &&
        d.getMonth() === today.getMonth() &&
        d.getFullYear() === today.getFullYear()
      );
    }).length;
  }, [bookings]);

  const completed = bookings.filter(
    (b: any) => b.status === "COMPLETED"
  ).length;

  const pending = bookings.length - completed;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      {/* HEADER */}
      <header>
        <h1 className="text-3xl font-bold">Partner Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Bookings, earnings & notifications
        </p>
      </header>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6">
        <Stat label="Today's Bookings" value={todayCount} />
        <Stat label="Pending" value={pending} />
        <Stat label="Completed" value={completed} />
      </div>

      {/* CHARTS */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-card p-6 lg:col-span-2 border rounded-xl">
          <EarningsChart />
        </div>
        <div className="bg-card p-6 border rounded-xl">
          <JobsBarChart />
        </div>
      </div>

      {/* BOOKINGS */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <h4 className="mb-4 flex items-center gap-1 font-semibold">
            <CalendarClock className="h-5 w-5 text-primary" />
            Assigned Bookings
          </h4>

          <div className="space-y-2">
            {bookings.map((b: any) => (
              <div
                key={b.id}
                onClick={() => setSelectedBooking(b.booking)}
                className="flex justify-between items-center p-2 border rounded-lg
                           hover:bg-muted/40 cursor-pointer"
              >
                <div>
                  <p className="font-semibold">
                    {b.customer?.name}
                  </p>

                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(b.booking.startTime).toLocaleString()} –{" "}
                    {new Date(b.booking.endTime).toLocaleString()}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    Service: {b.serviceCategory}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${BookingStatusColor(
                      b.status
                    )}`}
                  >
                    {b.status}
                  </span>

                  <Link href={`/partner/bookings/details/${b.booking.id}`}>
                    <button className="btn btn-ghost text-primary">
                      Details
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TIMELINE */}
        <div className="card">
          {selectedBooking ? (
            <BookingTimeline bookingId={selectedBooking.id} />
          ) : (
            <p className="text-muted-foreground">
              Select a booking to view timeline
            </p>
          )}
        </div>
      </div>

      {showNotifications && (
        <NotificationsPanel onClose={() => setShowNotifications(false)} />
      )}

      {otpBooking && (
        <OtpVerifyModal
          booking={otpBooking}
          onClose={() => setOtpBooking(null)}
        />
      )}
    </div>
  );
}

/* ---------- STAT CARD ---------- */
function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-card rounded-xl text-center p-6 border">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}
