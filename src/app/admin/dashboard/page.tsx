"use client";

import { useEffect, useState } from "react";
import { adminService } from "@/services/admin.service";
import { Spinner } from "@/components/ui/spinner";

import StatsGrid from "@/components/admin/dashboard/StatsGrid";
import RevenueChart from "@/components/admin/dashboard/RevenueChart";
import RecentActivity from "@/components/admin/dashboard/RecentActivity";
import PendingPanel from "@/components/admin/dashboard/PendingPanel";
import PendingPartnerAssignmentPanel from "@/components/admin/dashboard/PendingPartnerAssignmentPanel";
import { useAdminStats } from "@/hooks/admin/useAdminStats";

export default function AdminDashboard() {
  const { data: stats, isLoading, isError } = useAdminStats();

  if (isLoading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Spinner size={48} />
      </div>
    );
  }

  if (isError || !stats) {
    return (
      <div className="h-[60vh] flex items-center justify-center text-red-500">
        Failed to load dashboard data
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-4">
      <StatsGrid
        totalRevenue={stats.totalRevenue}
        totalUsers={stats.totalUsers}
        totalPartners={stats.totalPartners}
        totalBookings={stats.totalBookings}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <RevenueChart data={stats.monthlyRevenue} />
        <RecentActivity items={stats?.todaysBookings ?? []} />

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <PendingPanel
          title="Pending Partner Approvals"
          items={stats.pendingApproval}
          linkPath="/admin/partner/details/"
        />
        <PendingPartnerAssignmentPanel
          title="Pending Partner Assignment"
          items={stats.pendingBookingAssign}
        />
      </div>
    </div>
  );
}
