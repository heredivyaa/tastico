"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { adminService } from "@/services/admin.service";

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

import {
  Users,
  Briefcase,
  CalendarCheck,
  IndianRupee,
} from "lucide-react";

import { Spinner } from "@/components/ui/spinner";

/* ================= TYPES ================= */

type DashboardStats = {
  totalUsers: number;
  totalPartners: number;
  totalBookings: number;

  pendingPartners: any[];
  pendingBookingAssign: any[];

  todaysBookings: any[];
  monthlyRevenue: any[];
  monthlyBookings: any[];
};

/* ================= PAGE ================= */

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    async function loadStats() {
      const res: any = await adminService.getStats();
      const s = res?.data.stats ?? {};

      setStats({
        totalUsers: s.totalUsers ?? 0,
        totalPartners: s.totalPartners ?? 0,
        totalBookings: s.totalBookings ?? 0,

        pendingPartners: s.pendingApproval ?? [],
        pendingBookingAssign: s.pendingBookingAssign ?? [],

        todaysBookings: s.todaysBookings ?? [],
        monthlyRevenue: s.monthlyRevenue ?? [],
        monthlyBookings: s.monthlyBookings ?? [],
      });
    }

    loadStats();
  }, []);

  if (!stats) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Spinner size={48} />
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-gray-500">
          Overview of bookings, providers and revenue
        </p>
      </div>

      {/* ================= STATS CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total Revenue"
          value="₹12,45,000"
          icon={<IndianRupee />}
        />
        <StatCard
          title="Active Bookings"
          value={stats.totalBookings}
          icon={<CalendarCheck />}
        />
        <StatCard
          title="Active Providers"
          value={stats.totalPartners}
          icon={<Briefcase />}
        />
        <StatCard
          title="Customers"
          value={stats.totalUsers}
          icon={<Users />}
        />
      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-xl shadow p-4 sm:p-6 lg:col-span-2">
          <h2 className="font-semibold mb-4">Revenue Overview</h2>

          <div className="w-full h-[240px] sm:h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  dataKey="revenue"
                  stroke="#f97316"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity */}
        <div className="bg-white rounded-xl shadow p-4 sm:p-6">
          <h2 className="font-semibold mb-4">Recent Activity</h2>

          <div className="space-y-3 text-sm">
            {stats.todaysBookings.length > 0 ? (
              stats.todaysBookings.map((b: any) => (
                <Link
                  key={b.id}
                  href={`/admin/booking/details/${b.id}`}
                  className="block p-3 rounded-md hover:bg-gray-50"
                >
                  <p className="font-medium truncate">
                    {b.user?.name ?? "Customer"} booked a service
                  </p>
                  <p className="text-gray-500 text-xs truncate">
                    Booking ID: {b.id}
                  </p>
                </Link>
              ))
            ) : (
              <p className="text-gray-500">No activity today</p>
            )}
          </div>
        </div>
      </div>

      {/* ================= PENDING PANELS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <Panel
          title="Pending Partner Approvals"
          items={stats.pendingPartners}
          linkPath="/admin/partner/details/"
        />

        <Panel
          title="Pending Partner Assignment"
          items={stats.pendingBookingAssign}
          linkPath="/admin/booking/assign-partner/"
        />
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

const StatCard = ({ title, value, icon }: any) => (
  <div className="bg-white rounded-xl shadow p-4 sm:p-6 flex justify-between items-center">
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-xl sm:text-2xl font-bold mt-1">{value}</h3>
    </div>
    <div className="text-orange-500">{icon}</div>
  </div>
);

const Panel = ({ title, items, linkPath }: any) => (
  <div className="bg-white rounded-xl shadow p-4 sm:p-6">
    <h3 className="font-semibold mb-4">{title}</h3>

    {items.length > 0 ? (
      items.map((item: any) => (
        <Link
          key={item.id}
          href={`${linkPath}${item.id}`}
          className="flex justify-between py-3 border-b last:border-none text-sm"
        >
          <span className="truncate">
            {item.user?.name ?? item.id}
          </span>
          <span className="text-orange-500">View</span>
        </Link>
      ))
    ) : (
      <p className="text-sm text-gray-500">No pending items</p>
    )}
  </div>
);
