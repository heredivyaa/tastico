"use client";

import { useState } from "react";
import { useAdminBookings } from "@/hooks/admin/booking";
import { Spinner } from "@/components/ui/spinner";
import GoToBackButton from "@/components/shared/GoToBackButton";
import BookingFilters from "@/components/admin/booking/BookingFilters";
import BookingTable from "@/components/admin/booking/BookingTable";
import BookingMobileCards from "@/components/admin/booking/BookingMobileCards";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AdminBookingsPage() {
  const [status, setStatus] = useState("");
  const [assigned, setAssigned] = useState("");
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState<Date | undefined>();
  const [toDate, setToDate] = useState<Date | undefined>();

  const { data, isLoading, isError } = useAdminBookings({
    status,
    assigned,
    search,
    fromDate: fromDate?.toISOString(),
    toDate: toDate?.toISOString(),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Spinner size={50} />
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-center text-error-500">
        Failed to load bookings
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl md:text-2xl font-bold">All Bookings</h1>
        <Link href={`/admin/booking/create`}>
        <Button>
          Create Booking
        </Button>
        </Link>
        <GoToBackButton />
      </div>

      {/* FILTERS */}
      <BookingFilters
        status={status}
        assigned={assigned}
        search={search}
        fromDate={fromDate}
        toDate={toDate}
        setStatus={setStatus}
        setAssigned={setAssigned}
        setSearch={setSearch}
        setFromDate={setFromDate}
        setToDate={setToDate}
      />

      {/* EMPTY STATE */}
      {!data || data.length === 0 ? (
        <p className="text-center text-muted-foreground">
          No bookings found
        </p>
      ) : (
        <>
          <BookingTable data={data} />
          <BookingMobileCards data={data} />
        </>
      )}
    </div>
  );
}
