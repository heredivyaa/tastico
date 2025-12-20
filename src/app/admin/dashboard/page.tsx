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
  CheckCircle,
  CookingPot,
  Menu,
  MapPin,
  Gift,
  Calendar,
} from "lucide-react";

import { Spinner } from "@/components/ui/spinner";

/* ================= TYPES ================= */

type DashboardStats = {
  totalUsers: number;
  totalPartners: number;
  totalBookings: number;

  pendingPartners: any[];
  pendingBookingAssign: any[];
  pendingPayment: any[];

  todaysBookings: any[];
  monthlyRevenue: any[];
  monthlyBookings: any[];
};

/* ================= PAGE ================= */

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    async function loadStats() {
      try {
        const res: any = await adminService.getStats();
        const s = res?.data.stats ?? {};

        setStats({
          totalUsers: s.totalUsers ?? 0,
          totalPartners: s.totalPartners ?? 0,
          totalBookings: s.totalBookings ?? 0,

          pendingPartners: s.pendingApproval ?? [],
          pendingBookingAssign: s.pendingBookingAssign ?? [],
          pendingPayment: s.pendingPayment ?? [],

          todaysBookings: s.todaysBookings ?? [],
          monthlyRevenue: s.monthlyRevenue ?? [],
          monthlyBookings: s.monthlyBookings ?? [],
        });
      } catch (error) {
        console.error("Failed to load admin stats:", error);
      }
    }

    loadStats();
  }, []);

  if (!stats) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <section className="bg-primary py-20">
      <div className="max-w-7xl mx-auto px-6 space-y-14">

        {/* ================= HEADER ================= */}
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-primary-foreground">
            Admin Dashboard
          </h1>
          <p className="text-primary-foreground/70">
            Platform overview — bookings, partners, customers & revenue
          </p>
        </div>

        {/* ================= QUICK ACTIONS ================= */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <QuickLink title="Menu Manager" icon={<Menu />} href="/admin/menu" />
          <QuickLink title="City Manager" icon={<MapPin />} href="/admin/city/list" />
          <QuickLink title="Event Manager" icon={<Calendar />} href="/admin/event/list" />
          <QuickLink title="Offer Manager" icon={<Gift />} href="/admin/offers/list" />
          <QuickLink title="Hero Slider" icon={<Gift />} href="/admin/hero-slide" />
        </div>

        {/* ================= STATS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <DashboardCard title="Total Bookings" value={stats.totalBookings} />
          <Link href="/admin/partner/list">
            <DashboardCard title="Total Partners" value={stats.totalPartners} />
          </Link>
          <DashboardCard title="Total Customers" value={stats.totalUsers} />
        </div>

        {/* ================= CHARTS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ChartCard title="Revenue (Last 6 Months)">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={stats.monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line dataKey="revenue" stroke="#800020" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Monthly Bookings">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.monthlyBookings}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="bookings" fill="#800020" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* ================= TODAY BOOKINGS ================= */}
        <ContentCard title="Today's Bookings">
          {stats.todaysBookings.length > 0 ? (
            stats.todaysBookings.map((b: any) => (
              <RowItem
                key={b.id}
                label={b.user?.name ?? "Customer"}
                href={`/admin/booking/details/${b.id}`}
              />
            ))
          ) : (
            <p className="text-muted-foreground">No bookings today.</p>
          )}
        </ContentCard>

        {/* ================= PANELS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Panel
            title="Pending Partner Approvals"
            icon={<CheckCircle className="text-primary" />}
            items={stats.pendingPartners}
            linkPath="/admin/partner/details/"
          />

          <Panel
            title="Pending Partner Assignment"
            icon={<CookingPot className="text-primary" />}
            items={stats.pendingBookingAssign}
            linkPath="/admin/booking/assign-partner/"
          />
        </div>

      </div>
    </section>
  );
}

/* ================= COMPONENTS ================= */

const QuickLink = ({ title, icon, href }: any) => (
  <Link
    href={href}
    className="
      bg-card text-card-foreground
      border border-white/20
      rounded-xl p-4
      flex items-center gap-3
      transition-all
      hover:-translate-y-0.5
      hover:shadow-lg
    "
  >
    <span className="text-primary">{icon}</span>
    <span className="font-semibold">{title}</span>
  </Link>
);

const DashboardCard = ({ title, value }: any) => (
  <div className="bg-card border border-white/20 rounded-xl p-6 shadow">
    <p className="text-muted-foreground">{title}</p>
    <h3 className="text-3xl font-bold text-primary">{value}</h3>
  </div>
);

const ChartCard = ({ title, children }: any) => (
  <div className="bg-card border border-white/20 rounded-xl p-6 shadow">
    <h2 className="text-lg font-semibold mb-4 text-primary">
      {title}
    </h2>
    {children}
  </div>
);

const ContentCard = ({ title, children }: any) => (
  <div className="bg-card border border-white/20 rounded-xl p-6 shadow">
    <h2 className="text-lg font-semibold mb-4 text-primary">
      {title}
    </h2>
    {children}
  </div>
);

const RowItem = ({ label, href }: any) => (
  <div className="flex justify-between items-center py-3 border-b border-border">
    <span className="font-medium">{label}</span>
    <Link
      href={href}
      className="text-primary font-medium hover:underline"
    >
      View
    </Link>
  </div>
);

const Panel = ({ title, icon, items, linkPath }: any) => (
  <div className="bg-card border border-white/20 rounded-xl p-6 shadow">
    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-primary">
      {icon} {title}
    </h3>

    {Array.isArray(items) && items.length > 0 ? (
      items.map((item: any) => (
        <RowItem
          key={item.id}
          label={item.user?.name ?? item.id}
          href={`${linkPath}${item.id}`}
        />
      ))
    ) : (
      <p className="text-muted-foreground">No entries found.</p>
    )}
  </div>
);
