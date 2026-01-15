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
import { calculateServicePrice } from "@/app/utils/servicePriceCalculator";

export default function ReviewPage() {
  const booking = useSelector((state: RootState) => state.booking);
  const router = useRouter();
  const { mutate, isPending } = useCreateBooking();

  const [menuPrices, setMenuPrices] = useState<Record<string, number>>({});

  const guestCount = booking.guestCount ?? 1;
  const platformFee = 49;

  // -----------------------------
  // SERVICE TYPE CHECK
  // -----------------------------
  const isChefOrCook =
    booking.serviceCategory.includes("CHEF") ||
    booking.serviceCategory.includes("COOK");

  // -----------------------------
  // EVENT PRICE
  // -----------------------------
  const { data: event } = useEvent(booking.eventTypeId ?? undefined);
  const eventPrice = event?.price ?? 0;

  // -----------------------------
  // SERVICE BREAKDOWN (IMPORTANT)
  // -----------------------------
  const serviceBreakdown = useMemo<Record<string, number>>(() => {
  const breakdown: Record<string, number> = {};

  booking.serviceCategory.forEach((category) => {
    breakdown[category] = calculateServicePrice(
      category,
      guestCount
    );
  });

  return breakdown;
}, [booking.serviceCategory, guestCount]);


  // -----------------------------
  // TOTAL SERVICE PRICE
  // -----------------------------
  const servicePrice = useMemo(() => {
    return Object.values(serviceBreakdown).reduce(
      (sum, price) => sum + price,
      0
    );
  }, [serviceBreakdown]);

  // -----------------------------
  // GUEST CHARGES (RULE AS-IS)
  // -----------------------------
  const guestCharges =
    guestCount === 1 ? 100 : guestCount * 60;

  // -----------------------------
  // MENU PRICE HANDLING
  // -----------------------------
  const handleMenuPriceLoad = useCallback(
    (id: string, price: number) => {
      setMenuPrices((prev) => {
        if (prev[id] === price) return prev;
        return { ...prev, [id]: price };
      });
    },
    []
  );

  const menuTotal = useMemo(() => {
    return Object.values(menuPrices).reduce(
      (sum, price) => sum + price,
      0
    );
  }, [menuPrices]);

  // -----------------------------
  // FINAL TOTAL
  // -----------------------------
  const totalAmount =
    servicePrice +
    guestCharges +
    menuTotal +
    platformFee +
    eventPrice;

  // -----------------------------
  // GUARDS
  // -----------------------------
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

  // -----------------------------
  // SUBMIT
  // -----------------------------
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

      {isChefOrCook && (
        <MenuSummary
          menuItems={booking.menuItems}
          menuTotal={menuTotal}
          onPriceLoad={handleMenuPriceLoad}
        />
      )}

      <BillBreakdown
        serviceBreakdown={serviceBreakdown}
        guestCharges={guestCharges}
        menuTotal={menuTotal}
        platformFee={platformFee}
        eventPrice={eventPrice}
        totalAmount={totalAmount}
      />

      <ConfirmButton
        isPending={isPending}
        disabled={isChefOrCook && booking.menuItems.length === 0}
        onClick={submit}
      />
    </div>
  );
}
