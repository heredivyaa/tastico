import {
  Users,
  Briefcase,
  CalendarCheck,
  IndianRupee,
} from "lucide-react";
import StatCard from "./StatCard";
import Link from "next/link";

type Props = {
  totalRevenue:number,
  totalUsers: number;
  totalPartners: number;
  totalBookings: number;
};

export default function StatsGrid({
  totalRevenue,
  totalUsers,
  totalPartners,
  totalBookings,
}: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <Link href="/admin/finance" className="block">
        <StatCard
          title="Total Revenue"
          value={`₹ ${totalRevenue}`}
          icon={<IndianRupee />}
        />
      </Link>

      <Link href="/admin/booking" className="block">
        <StatCard
          title="Active Bookings"
          value={totalBookings}
          icon={<CalendarCheck />}
        />
      </Link>

      <Link href="/admin/partner/list" className="block">
        <StatCard
          title="Active Providers"
          value={totalPartners}
          icon={<Briefcase />}
        />
      </Link>

      <Link href="/admin/users" className="block">
        <StatCard
          title="Customers"
          value={totalUsers}
          icon={<Users />}
        />
      </Link>
    </div>

  );
}
