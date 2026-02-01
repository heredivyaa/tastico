"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

import EarningsChart from "@/components/partner/EarningsChart";
import JobsBarChart from "@/components/partner/JobsBarChart";
import NotificationsPanel from "@/components/partner/NotificationsPanel";
import OtpVerifyModal from "@/components/partner/OtpVerifyModal";

import AssignedBookingsList from "@/components/partner/AssignedBookingsList";
import BookingTimelinePanel from "@/components/partner/BookingTimelinePanel";

export default function PartnerDashboardPage() {
  /* ---------------- DASHBOARD API ---------------- */
  const {
    data,
    isLoading,
  } = useQuery({
    queryKey: ["partner-dashboard"],
    queryFn: async () => {
      const res = await api.get("/partner/dashboard/stats");
      return res.data;
    },
  });

  /* ---------------- LOCAL STATE ---------------- */
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  const [otpBooking, setOtpBooking] = useState<any | null>(null);

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading dashboard...</p>
      </div>
    );
  }

  /* ---------------- DATA SAFETY ---------------- */
  const stats = data?.stats;
  const bookings = data?.pendingBookings ?? [];
  const chartData = data?.chartData ?? [];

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
        <Stat label="Today's Bookings" value={stats?.today ?? 0} />
        <Stat label="Pending" value={stats?.pending ?? 0} />
        <Stat label="Completed" value={stats?.completed ?? 0} />
      </div>

      {/* CHARTS */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-card p-6 lg:col-span-2 border rounded-xl">
          <EarningsChart data={chartData} />
        </div>

        <div className="bg-card p-6 border rounded-xl">
          <JobsBarChart data={chartData} />
        </div>
      </div>

      {/* BOOKINGS */}
      <div className="grid lg:grid-cols-3 gap-6">
        <AssignedBookingsList
          bookings={bookings}
          onSelectBooking={setSelectedBooking}
        />

        <BookingTimelinePanel booking={selectedBooking} />
      </div>

      {/* MODALS */}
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
