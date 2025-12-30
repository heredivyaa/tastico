"use client";

import Link from "next/link";
import { Bell, CalendarClock } from "lucide-react";
import { useState, useMemo } from "react";

import EarningsChart from "@/components/partner/EarningsChart";
import JobsBarChart from "@/components/partner/JobsBarChart";
import NotificationsPanel from "@/components/partner/NotificationsPanel";
import BookingTimeline from "@/components/partner/BookingTimeline";
import OtpVerifyModal from "@/components/partner/OtpVerifyModal";
import { useAssignedBookings } from "@/hooks/partner/useAssignedBookings";
import { usePartnerNotifications } from "@/hooks/partner/usePartnerNotifications";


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
  const unread = notifications.filter((n: any) => !n.isRead).length;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  console.log(bookings);

  return (
    <div className="p-6 space-y-6 bg-amber-200 min-h-screen">
      {/* HEADER */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#800020]">
            Partner Dashboard
          </h1>
          <p className="text-sm text-gray-600">
            Bookings, earnings & notifications
          </p>
        </div>

        <div className="flex gap-3">
          <button
            className="relative p-2 rounded hover:bg-gray-100"
            onClick={() => setShowNotifications(true)}
          >
            <Bell className="w-6 h-6" />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1.5">
                {unread}
              </span>
            )}
          </button>

          <Link
            href="/partner/menu"
            className="px-4 py-2 bg-[#800020] text-white rounded"
          >
            My Menu
          </Link>
        </div>
      </header>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6">
        <Stat label="Today's Bookings" value={todayCount} />
        <Stat label="Pending" value={pending} />
        <Stat label="Completed" value={completed} />
      </div>

      {/* CHARTS */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="col-span-2 bg-white p-4 rounded shadow">
          <EarningsChart />
        </div>
        <div className="bg-white p-4 rounded shadow">
          <JobsBarChart />
        </div>
      </div>

      {/* BOOKINGS */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="col-span-2 bg-white p-4 rounded shadow">
          <h4 className="font-semibold mb-4 flex gap-2 items-center">
            <CalendarClock /> Assigned Bookings
          </h4>

          {bookings.map((b: any) => (
            <div
              key={b.id}
              className="flex justify-between border p-3 rounded mb-2"
            >
              <div>
                <p className="font-semibold">
                  {b.customer?.user?.name}
                </p>
                <div  className="flex">
                  <p className="text-xs text-gray-500">
                    {new Date(b.startTime).toLocaleString()}
                  </p>
                  <span> {`-`} </span>
                  <p className="text-xs text-gray-500">
                    {new Date(b.endTime).toLocaleString()}
                  </p>
                </div>

              </div>

              <div className="flex gap-2">
                <button
                  className="text-blue-600 underline text-sm"
                  onClick={() => setSelectedBooking(b)}
                >
                  Details
                </button>
                <button
                  className="bg-[#800020] text-white px-3 py-1 rounded text-sm"
                  onClick={() => setOtpBooking(b)}
                >
                  Verify OTP
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-4 rounded shadow">
          {selectedBooking ? (
            <BookingTimeline bookingId={selectedBooking.id} />
          ) : (
            <p className="text-gray-500">Select a booking</p>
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

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
