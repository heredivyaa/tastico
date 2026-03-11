"use client";

import { useParams } from "next/navigation";
import { useAdminBookingDetails } from "@/hooks/admin/booking";
import { Spinner } from "@/components/ui/spinner";

import BookingOverview from "./components/BookingOverview";
import AssignedPartners from "./components/AssignedPartners";
import BookingMenuItems from "./components/BookingMenuItems";
import CustomerDetails from "./components/CustomerDetails";
import StatusHistory from "./components/StatusHistory";

import BillBreakdown from "@/components/booking/BillBreakdown";
import PaymentDetails from "@/components/booking/PaymentDetails";
import GoToBackButton from "@/components/shared/GoToBackButton";
import CommissionBreakdown from "./components/CommissionBreakdown";
import AdditionalChargesPanel from "./components/AdditionalChargesPanel";

export default function AdminBookingDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { data: booking, isLoading, isError } = useAdminBookingDetails(id);

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="pt-20 flex justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError || !booking) {
    return (
      <p className="text-center text-red-600">
        Booking not found
      </p>
    );
  }

  return (
    <div className="space-y-2 card p-2 rounded-md">
      <GoToBackButton />

      {/* OVERVIEW */}
      <BookingOverview booking={booking} />


      {/* BILL BREAKDOWN */}
      {booking.billBreakdown && (
        <BillBreakdown bill={booking.billBreakdown} />
      )}


      {/* COMMISSION BREAKDOWN */}
      {booking.commission && (
        <CommissionBreakdown commission={booking.commission} />
      )}

      {/* ADDITIONAL CHARGES — Admin can add post-confirmation */}
      <AdditionalChargesPanel booking={booking} />


      {/* ASSIGNED PARTNERS */}
      <AssignedPartners booking={booking} />

      {/* MENU ITEMS */}
      <BookingMenuItems bookingId={booking.id} items={booking.bookingItems} />

      {/* CUSTOMER */}
      <CustomerDetails customer={booking.customer} />

      {/* ADDRESS */}
      <div className="bg-card text-card-foreground rounded-xl border border-border shadow-sm p-5 space-y-2">
        <h2 className="text-xl font-semibold">
          Service Address
        </h2>

        <p className="text-sm text-muted-foreground">
          {booking.addressLine1}
          {booking.addressLine2 && `, ${booking.addressLine2}`}
        </p>

        {booking.latitude && booking.longitude && (
          <a
            href={`https://www.google.com/maps?q=${booking.latitude},${booking.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            View on Google Maps
          </a>
        )}
      </div>


      {/* STATUS HISTORY */}
      <StatusHistory history={booking.statusHistory} />

      {/* PAYMENT DETAILS */}
      {booking.payment?.length > 0 && (
        <PaymentDetails payments={booking.payment} />
      )}
    </div>
  );
}
