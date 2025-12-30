"use client";

import { Spinner } from "@/components/ui/spinner";
import { usePartnerBookings } from "@/hooks/partner/usePartnerBookings";
import Link from "next/link";

export default function PartnerBookingsPage() {
  const { data, isLoading } = usePartnerBookings();
  console.log(data);

  if (isLoading){
    return <div className="w-full h-96 flex items-center justify-center">
        <Spinner size={50}/>
    </div>
  }

  return (
    <div className="space-y-4 sm:mx-20">
      <h1 className="text-xl font-bold">All Bookings</h1>

      {data.map((b: any) => (
        <Link href={`/partner/bookings/details/${b.id}`} key={b.id}>
          <div key={b.id} className="border p-4 rounded bg-white mt-4">
            <p>ID: {b.id}</p>
            <p>Status: {b.status}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
