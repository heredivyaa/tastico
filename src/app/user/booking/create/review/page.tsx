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

  /* ---------------- SUCCESS SUBMISSION STATE ---------------- */
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successBookingId, setSuccessBookingId] = useState<string | null>(null);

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
        onSuccess: (data: any) => {
          if (data.requiresApproval) {
            setSuccessBookingId(data.bookingId);
            setShowSuccessMessage(true);
          } else {
            router.push(
              `/user/booking/create/payment?bookingId=${data.bookingId}`
            );
          }
        },
      }
    );
  };

  /* ---------------- SUCCESS UI ---------------- */
  if (showSuccessMessage) {
    return (
      <div className="max-w-xl card mx-auto py-10 px-6 space-y-6  shadow-lg rounded-2xl mt-10 text-center">
        <div className="flex justify-center">
          <div className="bg-green-100 p-4 rounded-full">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-bold ">Booking Submitted!</h2>

        <div className="card p-5 text-left space-y-3">
          <p className="font-medium text-lg text-green-600">
            For any help, please contact: <br />
            <span className="text-2xl font-bold">+91 6209628084</span>
          </p>
          <p >
            We will check if a singer is available in your area and inform you shortly.
          </p>
          <p >
            Once confirmed by the admin, you will be able to proceed with the payment.
          </p>
          <p className="text-sm mt-2">
            Reference ID: #{successBookingId?.slice(0, 8).toUpperCase()}
          </p>
        </div>

        <p className="text-lg font-medium ">
          Thank you for choosing Tastico for your party!
        </p>

        <button
          onClick={() => router.push("/user/dashboard")}
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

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
