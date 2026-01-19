"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";

import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

import {
  useAdminBookingDetails,
  useAssignPartner,
} from "@/hooks/admin/booking";
import { usePartners } from "@/hooks/services/partner/usePartners";
import Link from "next/link";
import CustomerDetails from "../components/CustomerDetails";
import { toast } from "react-toastify";

// ================= TYPES =================
type Partner = {
  id: string;
  serviceCategories: string[];
  user: {
    name: string;
  };
  ratingSummary?: {
    average: string | null;
    count: number;
  };
};

export default function AssignPartnerPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  // ================= BOOKING =================
  const {
    data: booking,
    isLoading: bookingLoading,
  } = useAdminBookingDetails(id);

  // ================= PARTNERS =================
  const {
    data: partners = [],
    isLoading: partnersLoading,
  } = usePartners("");

  const assignPartner = useAssignPartner();

  // ================= STATE =================
  const [selectedPartner, setSelectedPartner] =
    useState<Partner | null>(null);

  // ================= FILTER BY SERVICE =================
  const eligiblePartners = useMemo(() => {
    if (!booking) return [];
    return partners.filter((p: Partner) =>
      p.serviceCategories.includes(booking.serviceCategory)
    );
  }, [partners, booking]);

  console.log('Partners:- ', partners);
  console.log('Eligible Partners:- ', eligiblePartners);

  // ================= LOADING =================
  if (bookingLoading || partnersLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Spinner size={40} />
      </div>
    );
  }

  if (!booking) {
    return <p className="text-center">Booking not found</p>;
  }

  // ================= STATUS GUARD =================
  if (booking.status !== "PENDING_ASSIGNMENT" && booking.bookingPartners?.length > 0) {

    return (
      <div className="bg-white p-6 rounded shadow">
        <p className="text-red-600 font-semibold">
          ❌ Partner can only be assigned when booking is in
          <b> PENDING_ASSIGNMENT</b> state.
        </p>
      </div>
    );
  }

  // ================= ASSIGN HANDLER =================
  const handleAssign = () => {
    if (!selectedPartner) return;

    assignPartner.mutate(
      {
        bookingId: booking.id,
        partnerId: selectedPartner.id,
      },
      {
        onSuccess: () => {
          router.push(`/admin/booking/${booking.id}`);
          toast.success('Partner Assign Successfully');
        },
      }
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* ================= HEADER ================= */}
      <div className="bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-2">
          Assign Partner
        </h1>
        <p className="text-gray-500 text-sm">
          Booking ID: {booking.id}
        </p>
      </div>

      {/* ================= BOOKING SUMMARY ================= */}
      <div className="bg-white p-6 rounded shadow text-sm space-y-1">
        <div className="grid grid-cols-2 gap-4">
          <p><b>Service:</b> {booking.serviceCategory}</p>
          <p><b>Guests:</b> {booking.guestCount}</p>
          <p><b>Date:</b> {new Date(booking.bookingDate).toDateString()}</p>
          <p><b>Amount:</b> ₹{booking.totalAmount}</p>
        </div>

        {/* CUSTOMER */}
        <CustomerDetails customer={booking.customer} />

        {/* ADDRESS */}
        <div className="bg-white rounded-xl shadow p-5 space-y-2">
          <h2 className="text-xl font-semibold">Service Address</h2>

          <p className="text-sm text-gray-700">
            {booking.addressLine1}
            {booking.addressLine2 && `, ${booking.addressLine2}`}
          </p>

          {booking.latitude && booking.longitude && (
            <a
              href={`https://www.google.com/maps?q=${booking.latitude},${booking.longitude}`}
              target="_blank"
              className="text-sm text-blue-600 underline"
            >
              View on Google Maps
            </a>
          )}
        </div>
      </div>

      {/* ================= AVAILABLE PARTNERS ================= */}
      <div className="bg-white p-6 rounded shadow space-y-4">
        <h2 className="text-lg font-semibold">
          Available Partners
        </h2>

        {eligiblePartners.length === 0 ? (
          <p className="text-red-600">
            No approved partners available for this service
          </p>
        ) : (
          <div className="space-y-3">
            {eligiblePartners.map((p: Partner) => {
              const isSelected = selectedPartner?.id === p.id;

              return (
                <div
                  key={p.id}
                  className="flex items-center justify-between border rounded p-3"
                >
                  <div>
                    <p className="font-medium">
                      {p.user.name}
                    </p>

                    {p.ratingSummary?.average && (
                      <p className="text-sm text-gray-500">
                        ⭐ {p.ratingSummary.average} (
                        {p.ratingSummary.count})
                      </p>
                    )}
                  </div>

                  {isSelected ? (
                    <Button
                      variant="outline"
                      onClick={() => setSelectedPartner(null)}
                    >
                      Remove
                    </Button>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <Link href={`/admin/partner/details/${p.id}`} className="ml-4 text-sm text-blue-600 underline">
                        Details
                      </Link>
                      <Button
                        onClick={() => setSelectedPartner(p)}
                      >
                        Add
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ================= SELECTED PARTNER ================= */}
      {selectedPartner && (
        <div className="bg-white p-6 rounded shadow space-y-4">
          <h2 className="text-lg font-semibold">
            Selected Partner
          </h2>

          <div className="flex items-center justify-between border rounded p-3">
            <div>
              <p className="font-medium">
                {selectedPartner.user.name}
              </p>

              {selectedPartner.ratingSummary?.average && (
                <p className="text-sm text-gray-500">
                  ⭐ {selectedPartner.ratingSummary.average} (
                  {selectedPartner.ratingSummary.count})
                </p>
              )}
            </div>

            <Button
              variant="outline"
              onClick={() => setSelectedPartner(null)}
            >
              Remove
            </Button>

          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleAssign}
              disabled={assignPartner.isPending}
            >
              {assignPartner.isPending
                ? "Assigning..."
                : "Assign Partner"}
            </Button>

            <Button
              variant="outline"
              onClick={() =>
                router.push(`/admin/bookings/${booking.id}`)
              }
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
