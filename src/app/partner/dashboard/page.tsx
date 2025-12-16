"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { partnerService } from "@/services/partner.service";
import { CalendarClock, CheckCircle, Bell } from "lucide-react";

import EarningsChart from "@/components/partner/EarningsChart";
import JobsBarChart from "@/components/partner/JobsBarChart";
import NotificationsPanel from "@/components/partner/NotificationsPanel";
import OtpVerifyModal from "@/components/partner/OtpVerifyModal";
import BookingTimeline from "@/components/partner/BookingTimeline";

export default function PartnerDashboard() {
  const [assigned, setAssigned] = useState<any[]>([]);
  const [todayCount, setTodayCount] = useState(0);
  const [stats, setStats] = useState({ completed: 0, pending: 0, earningsTotal: 0 });
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  const [otpModalBooking, setOtpModalBooking] = useState<any | null>(null);

  const loadAssigned = useCallback(async () => {
    try {
      const res = await partnerService.getAssignedBookings();
      // axios shape: res.data
      const bookings = res.data?.bookings ?? res.data ?? [];
      setAssigned(bookings);

      const now = new Date();
      setTodayCount(bookings.filter((b: any) => {
        const d = new Date(b.date);
        return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
      }).length);

      setStats({
        completed: bookings.filter((b: any) => b.status === "COMPLETED").length,
        pending: bookings.filter((b: any) => b.status !== "COMPLETED").length,
        earningsTotal: 0,
      });
    } catch (err) {
      console.error("loadAssigned", err);
    }
  }, []);

  useEffect(() => {
    loadAssigned();
  }, [loadAssigned]);

  // Earnings + monthly jobs fetch handled by children or here:
  return (
    <div className="p-6 space-y-6 bg-amber-200">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#800020]">Partner Dashboard</h1>
          <p className="text-sm text-gray-600">Overview of your bookings, earnings and tasks</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            className="relative p-2 rounded-md hover:bg-gray-100"
            onClick={() => setShowNotifications((s) => !s)}
            title="Notifications"
          >
            <Bell className="w-6 h-6 text-gray-700" />
          </button>
          <Link href="/partner/menu" className="px-4 py-2 bg-[#800020] text-white rounded-md">My Menu</Link>
        </div>
      </header>

      {/* TOP PANELS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-4 shadow">
          <p className="text-sm text-gray-500">Today's Bookings</p>
          <h3 className="text-2xl font-bold">{todayCount}</h3>
        </div>

        <div className="bg-white rounded-xl p-4 shadow">
          <p className="text-sm text-gray-500">Active / Pending</p>
          <h3 className="text-2xl font-bold">{stats.pending}</h3>
        </div>

        <div className="bg-white rounded-xl p-4 shadow">
          <p className="text-sm text-gray-500">Completed</p>
          <h3 className="text-2xl font-bold">{stats.completed}</h3>
        </div>
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-2 bg-white p-4 rounded-xl shadow">
          <h4 className="font-semibold mb-2">Earnings (Last 6 months)</h4>
          <EarningsChart />
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h4 className="font-semibold mb-2">Monthly Jobs (This Year)</h4>
          <JobsBarChart />
        </div>
      </div>

      {/* ASSIGNED BOOKINGS + TIMELINE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-2 bg-white p-4 rounded-xl shadow">
          <h4 className="font-semibold mb-4 flex items-center gap-2"><CalendarClock /> Assigned Bookings</h4>

          {assigned.length === 0 ? (
            <p className="text-gray-500">No assignments yet.</p>
          ) : (
            <div className="space-y-3">
              {assigned.map((b: any) => (
                <div key={b.id} className="flex items-center justify-between border p-3 rounded">
                  <div>
                    <div className="font-semibold">{b.customer?.user?.name || b.customerName || "Customer"}</div>
                    <div className="text-xs text-gray-500">{new Date(b.date).toLocaleString()}</div>
                    <div className="text-xs text-gray-500">{b.city?.name} • {b.eventType?.name}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={async () => {
                        setSelectedBooking(b);
                      }}
                      className="text-sm underline text-blue-600"
                    >
                      Details
                    </button>

                    <button
                      onClick={() => setOtpModalBooking(b)}
                      className="px-3 py-1 bg-[#800020] text-white rounded text-sm"
                    >
                      Verify OTP
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h4 className="font-semibold mb-2">Booking Timeline</h4>

          {selectedBooking ? (
            <BookingTimeline
              bookingId={selectedBooking.id}
              onStatusUpdated={() => loadAssigned()}
            />
          ) : (
            <p className="text-gray-500">Select a booking to see timeline & update status.</p>
          )}
        </div>
      </div>

      {/* Notifications panel */}
      {showNotifications && (
        <NotificationsPanel onClose={() => setShowNotifications(false)} />
      )}

      {/* OTP Modal */}
      {otpModalBooking && (
        <OtpVerifyModal
          booking={otpModalBooking}
          onClose={() => setOtpModalBooking(null)}
          onVerified={() => {
            setOtpModalBooking(null);
            loadAssigned();
          }}
        />
      )}
    </div>
  );
}
