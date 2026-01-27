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

  const todayCount = useMemo(() => {
    return bookings.filter((b: any) => {
      const d = new Date(b.date);
      return (
        d.getDate() === today.getDate() &&
        d.getMonth() === today.getMonth() &&
        d.getFullYear() === today.getFullYear()
      );
    }).length;
  }, [bookings]);

  const completed = bookings.filter((b: any) => b.status === "COMPLETED").length;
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
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Partner Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Bookings, earnings & notifications
          </p>
        </div>
      </header>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6">
        <Stat label="Today's Bookings" value={todayCount} />
        <Stat label="Pending" value={pending} />
        <Stat label="Completed" value={completed} />
      </div>

      {/* CHARTS */}
      <div className="grid lg:grid-cols-3 gap-6 ">
        <div className="bg-card rounded-xl text-center p-6 shadow lg:col-span-2 border border-border">
          <EarningsChart />
        </div>
        <div className="bg-card rounded-xl text-center p-6 shadow border border-border">
          <JobsBarChart />
        </div>
      </div>

      {/* BOOKINGS */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <h4 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
            <CalendarClock className="h-5 w-5 text-primary" />
            Assigned Bookings
          </h4>

          <div className="space-y-3">
            {bookings.map((b: any) => (
              <div
                key={b.id}
                onClick={() => setSelectedBooking(b)}
                className="flex justify-between items-center rounded-lg border border-border p-4
                           bg-card hover:bg-muted/40 transition cursor-pointer"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    {b.customer?.user?.name}
                  </p>

                  <div className="mt-1 flex gap-1 text-xs text-muted-foreground">
                    <span>{new Date(b.startTime).toLocaleString()}</span>
                    <span>-</span>
                    <span>{new Date(b.endTime).toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`${BookingStatusColor(
                      b.status
                    )} text-xs font-semibold`}
                  >
                    {b.status}
                  </span>

                  <Link href={`bookings/details/${b.id}`}>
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

/* ---------------- STATS CARD ---------------- */

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-card rounded-xl text-center p-6 shadow border border-border">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
    </div>
  );
}
