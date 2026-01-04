import { Users, Briefcase, CalendarCheck, IndianRupee } from "lucide-react";
import StatCard from "./StatCard";

type Props = {
  totalUsers: number;
  totalPartners: number;
  totalBookings: number;
};

export default function StatsGrid({
  totalUsers,
  totalPartners,
  totalBookings,
}: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      <StatCard title="Total Revenue" value="₹12,45,000" icon={<IndianRupee />} />
      <StatCard title="Active Bookings" value={totalBookings} icon={<CalendarCheck />} />
      <StatCard title="Active Providers" value={totalPartners} icon={<Briefcase />} />
      <StatCard title="Customers" value={totalUsers} icon={<Users />} />
    </div>
  );
}
