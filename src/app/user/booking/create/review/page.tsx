"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useCreateBooking } from "@/hooks/user/booking/useCreateBooking";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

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

  const menuTotal = Object.values(menuPrices).reduce((a, b) => a + b, 0);
  const guestCount = booking.guestCount ?? 1;
  const platformFee = 50;

  const isChefOrCook =
    booking.serviceCategory.includes("CHEF") ||
    booking.serviceCategory.includes("COOK");

  const { data: event } = useEvent(booking.eventTypeId ?? undefined);
  const eventPrice = event?.price ?? 0;

  const totalAmount =
    (guestCount === 1 ? 100 : guestCount * 60) +
    platformFee +
    menuTotal +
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
        onPriceLoad={(id: string, price: number) =>
          setMenuPrices((prev) => ({
            ...prev,
            [id]: price,
          }))
        }

      />

      <BillBreakdown
        menuTotal={menuTotal}
        guestCount={guestCount}
        platformFee={platformFee}
        eventPrice={eventPrice}
        totalAmount={totalAmount}
      />

      <ConfirmButton
        isPending={isPending}
        disabled={Object.keys(menuPrices).length === 0}
        onClick={submit}
      />
    </div>
  );
}
