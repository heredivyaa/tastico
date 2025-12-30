"use client";

import Link from "next/link";
import { useAssignedBookings } from "@/hooks/partner/usePartnerBookings";

export default function AssignedBookingsPage() {
  const { data, isLoading } = useAssignedBookings();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Assigned Bookings</h1>

      {data.map((b: any) => (
        <div key={b.id} className="border p-4 rounded">
          <p>Booking ID: {b.id}</p>
          <p>Status: {b.status}</p>

          <Link
            href={`/partner/bookings/details/${b.id}`}
            className="text-blue-600"
          >
            View Details →
          </Link>
        </div>
      ))}
    </div>
  );
}
