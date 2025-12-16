"use client";

import React, { useEffect, useState } from "react";
import { partnerService } from "@/services/partner.service";

const STATUS_ORDER = ["PENDING", "CONFIRMED", "PREPARING", "REACHED", "COMPLETED", "CANCELLED"];

export default function BookingTimeline({ bookingId, onStatusUpdated }: { bookingId: string, onStatusUpdated?: () => void }) {
  const [booking, setBooking] = useState<any | null>(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await partnerService.getBookingDetails(bookingId);
        const payload = res.data ?? res;
        if (mounted) setBooking(payload.booking ?? payload);
      } catch (e) {
        console.error(e);
      }
    }
    load();
    return () => { mounted = false; };
  }, [bookingId]);

  if (!booking) return <div className="text-gray-500">Loading timeline...</div>;

  const currentIndex = STATUS_ORDER.indexOf(booking.status);

  async function updateTo(nextStatus: string) {
    try {
      setUpdating(true);
      await partnerService.updateBookingStatus(bookingId, { status: nextStatus });
      // refresh
      const res = await partnerService.getBookingDetails(bookingId);
      setBooking(res.data?.booking ?? res);
      onStatusUpdated?.();
    } catch (e) {
      console.error(e);
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div>
      <div className="space-y-3">
        {STATUS_ORDER.map((s, idx) => {
          const isActive = idx <= currentIndex;
          return (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isActive ? "bg-[#800020] text-white" : "bg-gray-200 text-gray-600"}`}>
                {idx + 1}
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <div className={`font-medium ${isActive ? "" : "text-gray-500"}`}>{s}</div>
                  <div className="text-xs text-gray-400">{/* optionally show timestamps */}</div>
                </div>
                {idx === currentIndex && (
                  <div className="mt-2 flex gap-2">
                    {idx < STATUS_ORDER.length - 1 && (
                      <button
                        disabled={updating}
                        onClick={() => updateTo(STATUS_ORDER[idx + 1])}
                        className="px-3 py-1 bg-[#800020] text-white rounded"
                      >
                        Move to {STATUS_ORDER[idx + 1]}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
