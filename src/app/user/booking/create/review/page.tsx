"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useCreateBooking } from "@/hooks/user/booking/useCreateBooking";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useCallback } from "react";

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

  const [menuPrices, setMenuPrices] = useState<Record<string, number>>({});

  const guestCount = booking.guestCount ?? 1;
  const platformFee = 49;

  const isChefOrCook =
    booking.serviceCategory.includes("CHEF") ||
    booking.serviceCategory.includes("COOK");

  const { data: event } = useEvent(booking.eventTypeId ?? undefined);
  const eventPrice = event?.price ?? 0;

  // ✅ RECEIVE PRICE FROM CHILD
  const handleMenuPriceLoad = useCallback(
    (id: string, price: number) => {
      setMenuPrices((prev) => {
        if (prev[id] === price) return prev; // avoid re-render loop
        return { ...prev, [id]: price };
      });
    },
    []
  );

  // ✅ CALCULATE MENU TOTAL
  const menuTotal = useMemo(() => {
    return Object.values(menuPrices).reduce(
      (sum, price) => sum + price,
      0
    );
  }, [menuPrices]);

  const perPersonTotal = guestCount ===1?100:guestCount* 59;

  const totalAmount =
    perPersonTotal + menuTotal + platformFee + eventPrice;

  // Guards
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
      <h1 className="text-3xl font-bold text-white">
        Review Booking
      </h1>

      <ServiceSummary booking={booking} />
      <EventSummary event={event} />

      <MenuSummary
        menuItems={booking.menuItems}
        menuTotal={menuTotal}
        onPriceLoad={handleMenuPriceLoad}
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
