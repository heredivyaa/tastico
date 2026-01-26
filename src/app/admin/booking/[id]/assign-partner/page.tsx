"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import Link from "next/link";
import { toast } from "react-toastify";

import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

import {
  useAdminBookingDetails,
  useAssignPartner,
} from "@/hooks/admin/booking";
import { usePartners } from "@/hooks/services/partner/usePartners";

import CustomerDetails from "../components/CustomerDetails";
import GoToBackButton from "@/components/shared/GoToBackButton";

/* ================= TYPES ================= */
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

  /* ================= BOOKING ================= */
  const {
    data: booking,
    isLoading: bookingLoading,
  } = useAdminBookingDetails(id);

  /* ================= PARTNERS ================= */
  const {
    data: partners = [],
    isLoading: partnersLoading,
  } = usePartners("");

  const assignPartner = useAssignPartner();

  /* ================= STATE ================= */
  const [selectedPartner, setSelectedPartner] =
    useState<Partner | null>(null);

  /* ================= FILTER ================= */
  const eligiblePartners = useMemo(() => {
    if (!booking) return [];
    return partners.filter((p: Partner) =>
      p.serviceCategories.includes(booking.serviceCategory)
    );
  }, [partners, booking]);

  /* ================= LOADING ================= */
  if (bookingLoading || partnersLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <Spinner size={40} />
      </div>
    );
  }

  if (!booking) {
    return (
      <p className="text-center text-muted-foreground">
        Booking not found
      </p>
    );
  }

  /* ================= STATUS GUARD ================= */
  if (
    booking.status !== "PENDING_ASSIGNMENT" &&
    booking.bookingPartners?.length > 0
  ) {
    return (
      <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm">
        <GoToBackButton/>
        <p className="font-semibold text-error-500">
          Partner can only be assigned when booking is in
          <b> PENDING_ASSIGNMENT</b> state.
        </p>
      </div>
    );
  }

  /* ================= ASSIGN HANDLER ================= */
  const handleAssign = () => {
    if (!selectedPartner) return;

    assignPartner.mutate(
      {
        bookingId: booking.id,
        partnerId: selectedPartner.id,
      },
      {
        onSuccess: () => {
          toast.success("Partner assigned successfully");
          router.push(`/admin/booking/${booking.id}`);
        },
      }
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <GoToBackButton/>
      {/* ================= HEADER ================= */}
      <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm">
        <h1 className="text-2xl font-bold">
          Assign Partner
        </h1>
        <p className="text-sm text-muted-foreground">
          Booking ID: {booking.id}
        </p>
      </div>

      {/* ================= BOOKING SUMMARY ================= */}
      <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm space-y-4 text-sm">
        <div className="grid grid-cols-2 gap-4">
          <p>
            <span className="text-muted-foreground">Service:</span>{" "}
            <b>{booking.serviceCategory}</b>
          </p>
          <p>
            <span className="text-muted-foreground">Guests:</span>{" "}
            <b>{booking.guestCount}</b>
          </p>
          <p>
            <span className="text-muted-foreground">Date:</span>{" "}
            <b>{new Date(booking.bookingDate).toDateString()}</b>
          </p>
          <p>
            <span className="text-muted-foreground">Amount:</span>{" "}
            <b>₹{booking.totalAmount}</b>
          </p>
        </div>

        <CustomerDetails customer={booking.customer} />

        {/* ================= ADDRESS ================= */}
        <div className="bg-muted rounded-xl p-5 space-y-2">
          <h2 className="text-lg font-semibold">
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
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              View on Google Maps
            </a>
          )}
        </div>
      </div>

      {/* ================= AVAILABLE PARTNERS ================= */}
      <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm space-y-4">
        <h2 className="text-lg font-semibold">
          Available Partners
        </h2>

        {eligiblePartners.length === 0 ? (
          <p className="text-error-500">
            No approved partners available for this service
          </p>
        ) : (
          <div className="space-y-3">
            {eligiblePartners.map((p: Partner) => {
              const isSelected = selectedPartner?.id === p.id;

              return (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-4 border border-border rounded-lg p-3"
                >
                  <div>
                    <p className="font-medium">
                      {p.user.name}
                    </p>

                    {p.ratingSummary?.average && (
                      <p className="text-xs text-muted-foreground">
                        ⭐ {p.ratingSummary.average} (
                        {p.ratingSummary.count})
                      </p>
                    )}
                  </div>

                  {isSelected ? (
                    <Button
                      size="sm"
                      className="btn-outline"
                      onClick={() => setSelectedPartner(null)}
                    >
                      Remove
                    </Button>
                  ) : (
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/admin/partner/details/${p.id}`}
                        className="text-sm text-primary underline-offset-4 hover:underline"
                      >
                        Details
                      </Link>

                      <Button
                        size="sm"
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
        <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm space-y-4">
          <h2 className="text-lg font-semibold">
            Selected Partner
          </h2>

          <div className="flex items-center justify-between border border-border rounded-lg p-3">
            <div>
              <p className="font-medium">
                {selectedPartner.user.name}
              </p>

              {selectedPartner.ratingSummary?.average && (
                <p className="text-xs text-muted-foreground">
                  ⭐ {selectedPartner.ratingSummary.average} (
                  {selectedPartner.ratingSummary.count})
                </p>
              )}
            </div>

            <Button
              size="sm"
              className="btn-outline"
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
              className="btn-outline"
              onClick={() =>
                router.push(`/admin/booking/${booking.id}`)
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
