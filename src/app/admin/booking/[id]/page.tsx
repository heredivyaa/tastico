"use client";

import { useParams } from "next/navigation";
import {
  useAdminBookingDetails,
} from "@/hooks/admin/booking";

import { Spinner } from "@/components/ui/spinner";
import { BookingStatus } from "@/generated/prisma/enums";
import ShowLocationMap from "@/components/maps/ShowLocationMap";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// ---------------- HELPERS ----------------
const formatDate = (date: string | Date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatTime = (date: string | Date) =>
  new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

export default function AdminBookingDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const { data: booking, isLoading } =
    useAdminBookingDetails(id);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center pt-20">
        <Spinner size={50} />
      </div>
    );
  }

  if (!booking) return <p>Booking not found</p>;

  const assignedPartners = booking.bookingPartners ?? [];
  const isPartnerAssigned = assignedPartners.length > 0;

  // ---------------- STATUS COLOR ----------------
  const statusColor = (status: BookingStatus) => {
    switch (status) {
      case BookingStatus.PAYMENT_PENDING:
        return "bg-orange-100 text-orange-800";

      case BookingStatus.PAYMENT_FAILED:
        return "bg-red-100 text-red-800";

      case BookingStatus.PENDING_ASSIGNMENT:
        return "bg-yellow-100 text-yellow-800";

      case BookingStatus.ASSIGNED:
        return "bg-indigo-100 text-indigo-800";

      case BookingStatus.CONFIRMED:
        return "bg-blue-100 text-blue-800";

      case BookingStatus.REACHED:
        return "bg-purple-100 text-purple-800";

      case BookingStatus.IN_PROGRESS:
        return "bg-violet-100 text-violet-800";

      case BookingStatus.COMPLETED:
        return "bg-green-100 text-green-800";

      case BookingStatus.CANCELLED:
        return "bg-red-100 text-red-800";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };


  return (
    <div className="space-y-6">

      {/* ================= BOOKING OVERVIEW ================= */}
      <div className="bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">
            Booking Overview
          </h2>
          <span
            className={`px-3 py-1 rounded text-sm font-semibold ${statusColor(
              booking.status
            )}`}
          >
            {booking.status}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Date</p>
            <p className="font-medium">
              {formatDate(booking.bookingDate)}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Time</p>
            <p className="font-medium">
              {formatTime(booking.startTime)} –{" "}
              {formatTime(booking.endTime)}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Guests</p>
            <p className="font-medium">
              {booking.guestCount}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Amount</p>
            <p className="font-medium">
              ₹{booking.totalAmount}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Partner</p>

            {isPartnerAssigned ? (
              <span className="px-2 py-1 rounded text-xs font-semibold bg-green-100 text-green-800">
                Assigned
              </span>
            ) : (
              <div className="space-y-1">
                <span className="px-2 py-1 rounded text-xs font-semibold bg-red-100 text-red-800">
                  Pending
                </span>

                <Button size="sm" asChild>
                  <Link
                    href={`/admin/booking/${booking.id}/assign-partner`}
                  >
                    Assign
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= ASSIGNED PARTNERS ================= */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">
          Assigned Partner(s)
        </h2>

        {!isPartnerAssigned ? (
          <p className="text-sm text-gray-500">
            No partner assigned yet.
          </p>
        ) : (
          <div className="space-y-3">
            {assignedPartners.map((bp: any) => (
              <div
                key={bp.id}
                className="flex items-center justify-between border rounded p-3"
              >
                <div>
                  <p className="font-medium">
                    {bp.partner.user.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    Status: {bp.status}
                  </p>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  asChild
                >
                  <Link
                    href={`/admin/booking/${booking.id}/assign-partner`}
                  >
                    Reassign
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= SERVICE ADDRESS ================= */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">
          Service Address
        </h2>
        <p>{booking.addressLine1}</p>
        {booking.addressLine2 && (
          <p>{booking.addressLine2}</p>
        )}
        <p className="text-sm text-gray-500 mt-1">
          {booking.city?.name},{" "}
          {booking.city?.district},{" "}
          {booking.city?.state}
        </p>
      </div>

      {/* ================= CUSTOMER DETAILS ================= */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">
          Customer Details
        </h2>
        <p>
          <b>Name:</b>{" "}
          {booking.customer.user.name}
        </p>
        <p>
          <b>Phone:</b>{" "}
          {booking.customer.user.phone}
        </p>
        <p>
          <b>Email:</b>{" "}
          {booking.customer.user.email}
        </p>
        <p>
          <b>Address:</b>{" "}
          {booking.customer.address?.line1 ?? "-"}
        </p>
      </div>

      {/* ================= PAYMENT ================= */}
      {booking.payment && (
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">
            Payment
          </h2>
          <p>
            <b>Status:</b>{" "}
            {booking.payment.status}
          </p>
          <p>
            <b>Amount:</b>{" "}
            ₹{booking.payment.amount}
          </p>
          <p className="text-sm text-gray-500">
            Razorpay Order:{" "}
            {booking.payment.razorpayOrderId}
          </p>
        </div>
      )}

      {/* ================= LOCATION MAP ================= */}
      {booking.latitude && booking.longitude && (
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">
            Booking Location
          </h2>
          <ShowLocationMap
            latitude={booking.latitude}
            longitude={booking.longitude}
            address={`${booking.addressLine1}, ${booking.city?.name}`}
          />
        </div>
      )}

      {/* ================= STATUS HISTORY ================= */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">
          Status History
        </h2>
        <ul className="text-sm space-y-1">
          {booking.statusHistory.map((h: any) => (
            <li key={h.id}>
              {h.status} —{" "}
              <span className="text-gray-500">
                {new Date(h.changedAt).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
