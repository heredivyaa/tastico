"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useCreateBooking } from "@/hooks/user/booking/useCreateBooking";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";

import ServiceSummary from "./components/ServiceSummary";
import EventSummary from "./components/EventSummary";
import MenuSummary from "./components/MenuSummary";
import ConfirmButton from "./components/ConfirmButton";
import BillBreakdown from "./components/BillBreakdown";
import useEvent from "@/hooks/services/event/useEvent";

export default function ReviewPage() {
  const booking = useSelector((state: RootState) => state.booking);
  const router = useRouter();
  const { mutate, isPending } = useCreateBooking();

  const guestCount = booking.guestCount ?? 1;
  const platformFee = 49;

  const isChefOrCook =
    booking.serviceCategory.includes("CHEF") ||
    booking.serviceCategory.includes("COOK");

  const { data: event } = useEvent(booking.eventTypeId ?? undefined);
  const eventPrice = event?.price ?? 0;

  /**
   * 🧮 MENU TOTAL CALCULATION
   * Veg → 199
   * Non-Veg → 249
   */

  const menuTotal = useMemo(() => {
    return booking.menuItems.reduce((total, item) => {
      if (item) return total + 199;
      return total + 249;
    }, 0);
  }, [booking.menuItems]);

  /**
   * 👤 PER PERSON CHARGES
   */
  const perPersonTotal = guestCount * 59;

  /**
   * 💰 FINAL TOTAL
   */
  const totalAmount =
    perPersonTotal +
    menuTotal +
    platformFee +
    eventPrice;

  // 🚨 Guards
  useEffect(() => {
    if (
      !booking.cityId ||
      !booking.bookingDate ||
      !booking.startTime ||
      !booking.endTime ||
      booking.guestCount < 1
    ) {
      router.replace("/user/booking/create/details");
    }

    if (isChefOrCook && booking.menuItems.length === 0) {
      router.replace("/user/booking/create/menu");
    }
  }, [booking, isChefOrCook, router]);

  const submit = () => {
    mutate(
      { ...booking, totalAmount },
      {
        onSuccess: (data) =>
          router.push(
            `/user/booking/create/payment?bookingId=${data.bookingId}`
          ),
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto py-4 px-2 space-y-4">
      <h1 className="text-3xl font-bold text-white">Review Booking</h1>

      <ServiceSummary booking={booking} />
      <EventSummary event={event} />

      <MenuSummary
        menuItems={booking.menuItems}
        menuTotal={menuTotal}
      />

      <BillBreakdown
        guestCount={guestCount}
        perPersonTotal={perPersonTotal}
        menuTotal={menuTotal}
        platformFee={platformFee}
        eventPrice={eventPrice}
        totalAmount={totalAmount}
      />

      <ConfirmButton
        isPending={isPending}
        disabled={booking.menuItems.length === 0}
        onClick={submit}
      />
    </div>
  );
}
