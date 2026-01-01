"use client";

import { useParams } from "next/navigation";
import { useAdminBookingDetails } from "@/hooks/admin/booking";
import { Spinner } from "@/components/ui/spinner";

import BookingOverview from "./components/BookingOverview";
import AssignedPartners from "./components/AssignedPartners";
import BookingMenuItems from "./components/BookingMenuItems";
import CustomerDetails from "./components/CustomerDetails";
import PaymentDetails from "./components/PaymentDetails";
import StatusHistory from "./components/StatusHistory";

export default function AdminBookingDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { data: booking, isLoading } = useAdminBookingDetails(id);

  if (isLoading)
    return <div className="pt-20 flex justify-center"><Spinner size={50} /></div>;

  if (!booking) return <p>Booking not found</p>;

  return (
    <div className="space-y-6">
      <BookingOverview booking={booking} />
      <AssignedPartners booking={booking} />
      <BookingMenuItems items={booking.bookingItems} />
      <CustomerDetails customer={booking.customer} />
      <PaymentDetails payment={booking.payment} />
      <StatusHistory history={booking.statusHistory} />
    </div>
  );
}
