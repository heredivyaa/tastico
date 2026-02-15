"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { setBookingField } from "@/store/booking/booking.slice";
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
import { BillBreakdown as BillBreakdownType } from "@/types/billBreakdown";

export default function ReviewPage() {
  const booking = useSelector((state: RootState) => state.booking);
  const dispatch = useDispatch();
  const router = useRouter();
  const { mutate, isPending } = useCreateBooking();

  const [menuPrices, setMenuPrices] = useState<Record<string, number>>({});

  const guestCount = booking.guestCount ?? 1;
  const platformFee = 49;

  /* ---------------- SERVICE TYPE ---------------- */
  const isChefOrCook =
    booking.serviceCategory.includes("CHEF") ||
    booking.serviceCategory.includes("COOK");

  const isSinger =
    booking.serviceCategory.includes("SINGER");

  /* ---------------- EVENT ---------------- */
  const { data: event } = useEvent(booking.eventTypeId ?? undefined);
  const eventPrice = 0;

  /* ---------------- SERVICE BREAKDOWN ---------------- */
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

  const servicePrice = useMemo(
    () =>
      Object.values(serviceBreakdown).reduce(
        (sum, price) => sum + price,
        0
      ),
    [serviceBreakdown]
  );

  /* ---------------- GUEST CHARGES ---------------- */
  const guestCharges = isSinger
    ? 0
    : guestCount === 1
    ? 100
    : guestCount * 60;

  /* ---------------- MENU ---------------- */
  const handleMenuPriceLoad = useCallback(
    (id: string, price: number) => {
      setMenuPrices((prev) =>
        prev[id] === price ? prev : { ...prev, [id]: price }
      );
    },
    []
  );

  const menuTotal = useMemo(
    () =>
      Object.values(menuPrices).reduce(
        (sum, price) => sum + price,
        0
      ),
    [menuPrices]
  );

  /* ---------------- TOTAL ---------------- */
  const totalAmount =
    servicePrice +
    guestCharges +
    menuTotal +
    platformFee +
    eventPrice;

  /* ---------------- BILL BREAKDOWN ---------------- */
  const billBreakdown: BillBreakdownType = useMemo(
    () => ({
      services: serviceBreakdown,

      guestCharges: {
        guestCount: isSinger ? 0 : guestCount,
        rate: isSinger ? 0 : guestCount === 1 ? 100 : 60,
        amount: guestCharges,
      },

      menuTotal,

      ingredientTotal: 0,
      ingredientsOrdered: false,
      ingredientsPaid: false,

      eventCharges: eventPrice,
      platformFee,
      totalAmount,
    }),
    [
      serviceBreakdown,
      guestCount,
      guestCharges,
      menuTotal,
      eventPrice,
      platformFee,
      totalAmount,
      isSinger,
    ]
  );

  /* ---------------- GUARDS ---------------- */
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

  /* ---------------- SUBMIT ---------------- */
  const submit = () => {
    dispatch(
      setBookingField({
        key: "billBreakdown",
        value: billBreakdown,
      })
    );

    mutate(
      {
        ...booking,
        totalAmount,
        billBreakdown,
      },
      {
        onSuccess: (data) =>
          router.push(
            `/user/booking/create/payment?bookingId=${data.bookingId}`
          ),
      }
    );
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="max-w-4xl mx-auto py-2 px-3 space-y-4 bg-gray-100 rounded-2xl mt-2">
      {/* TITLE */}
      <h1 className="text-3xl font-bold text-primary-foreground">
        Review Booking
      </h1>

      {/* SECTIONS */}
      <div className="space-y-2">
        <ServiceSummary booking={booking} />
        <EventSummary event={event} />

        {/* Menu only for Chef / Cook */}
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
      </div>

      {/* CTA */}
      <ConfirmButton
        isPending={isPending}
        disabled={isChefOrCook && booking.menuItems.length === 0}
        onClick={submit}
      />
    </div>
  );
}
