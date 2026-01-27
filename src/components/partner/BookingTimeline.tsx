"use client";

import React from "react";
import { BookingStatus } from "@/generated/prisma/enums";
import { usePartnerBookingDetails } from "@/hooks/partner/usePartnerBookings";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

const STATUS_ORDER: BookingStatus[] = [
  BookingStatus.ASSIGNED,
  BookingStatus.CONFIRMED,
  BookingStatus.REACHED,
  BookingStatus.IN_PROGRESS,
  BookingStatus.COMPLETED,
  BookingStatus.CANCELLED,
];

export default function BookingTimeline({
  bookingId,
  onStatusUpdated,
}: {
  bookingId: string;
  onStatusUpdated?: () => void;
}) {
  const queryClient = useQueryClient();

  /* ---------------- FETCH BOOKING ---------------- */
  const { data, isLoading } = usePartnerBookingDetails(bookingId);
  const booking = data?.booking ?? data;

  /* ---------------- UPDATE STATUS ---------------- */
  const { mutate, isPending } = useMutation({
    mutationFn: async (status: BookingStatus) =>
      api.put(`/partner/booking/update-status/${bookingId}`, { status }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["partner-booking-details", bookingId],
      });

      queryClient.invalidateQueries({
        queryKey: ["partner-assigned-bookings"],
      });

      onStatusUpdated?.();
    },
  });

  if (isLoading || !booking) {
    return (
      <div className="text-muted-foreground">
        Loading timeline…
      </div>
    );
  }

  const currentIndex = STATUS_ORDER.indexOf(booking.status);

  // Safety fallback
  if (currentIndex === -1) {
    return (
      <div className="text-error text-sm">
        Unknown booking status
      </div>
    );
  }

  const isFinal =
    booking.status === BookingStatus.COMPLETED ||
    booking.status === BookingStatus.CANCELLED;

  return (
    <div className="space-y-4 bg-card p-4 rounded-lg border border-border">
      {STATUS_ORDER.map((status, idx) => {
        const isActive = idx <= currentIndex;
        const isCurrent = idx === currentIndex;

        return (
          <div key={status} className="flex gap-3 items-start">
            {/* STEP CIRCLE */}
            <div
              className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold
                ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
            >
              {idx + 1}
            </div>

            {/* STEP CONTENT */}
            <div className="flex-1">
              <span
                className={`font-medium ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {status}
              </span>

              {/* ACTION */}
              {isCurrent &&
                !isFinal &&
                idx < STATUS_ORDER.length - 1 && (
                  <div className="mt-2">
                    <button
                      disabled={isPending}
                      onClick={() =>
                        mutate(STATUS_ORDER[idx + 1])
                      }
                      className="btn btn-primary text-xs"
                    >
                      Move to {STATUS_ORDER[idx + 1]}
                    </button>
                  </div>
                )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
