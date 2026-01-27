"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import DashBoardSidebar from "@/components/user/dashboard/DashBoardSidebar";


export default function UserDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const res = await api.get("/users/dashboard");
        setData(res.data);
      } catch (err) {
        console.error("Dashboard load failed", err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  return (
    <main className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">
        Welcome, {data.user.name}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Stat title="Total Bookings" value={data.stats.totalBookings} />
        <Stat title="Active Bookings" value={data.stats.activeBookings} />
        <Stat title="Notifications" value={data.stats.notifications} />
      </div>
    </main>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return (
    <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
