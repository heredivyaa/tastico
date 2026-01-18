"use client";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  setBookingField,
  ServiceCategory,
} from "@/store/booking/booking.slice";
import { useRouter } from "next/navigation";
import { useCities } from "@/hooks/useCities";
import { City } from "@/types/city";

/* shadcn ui */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";

import { Separator } from "@/components/ui/separator";

import { CitySelector } from "@/components/user/booking/CitySelector";
import { ServiceSelector } from "@/components/user/booking/ServiceSelector";
import { DateAndTime } from "@/components/user/booking/DateAndTime";
import { AddressSection } from "@/components/user/booking/AddressSection";
import { LocationPicker } from "@/components/user/booking/LocationPicker";
import { toast } from "react-toastify";
import { useEffect, useMemo } from "react";


/* ---------------- SERVICES ---------------- */
const SERVICES: { label: string; value: ServiceCategory }[] = [
  { label: "Chef", value: "CHEF" },
  { label: "Cook", value: "COOK" },
  { label: "Bartender", value: "BARTENDER" },
  { label: "Waiter", value: "WAITER" },
  { label: "Cleaner", value: "CLEANER" },
];

const COOK_MAX_GUESTS = 8;


function GuestInput({ booking, dispatch }: any) {
  return (
    <div className="space-y-2">
      <Label>Guests</Label>
      <Input
        type="number"
        min={1}
        value={booking.guestCount}
        onChange={(e) => {
          const value = Number(e.target.value);

          dispatch(
            setBookingField({
              key: "guestCount",
              value,
            })
          );

          if (
            value >= COOK_MAX_GUESTS &&
            booking.serviceCategory.includes("COOK")
          ) {
            toast.error(
              "Cook service is not allowed for 10 or more guests. Please select Chef."
            );
          }
        }}
      />
    </div>
  );
}



export default function BookingDetailsPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const booking = useSelector((state: RootState) => state.booking);

  const { data, isLoading } = useCities();
  const cities: City[] = data?.cities ?? [];

  let isDisabled = false;

  const validation = useMemo(() => {
    if (!booking.cityId) {
      return { disabled: true, reason: "Please select a city" };
    }

    if (booking.serviceCategory.length === 0) {
      return { disabled: true, reason: "Please select a service" };
    }

    if (!booking.bookingDate) {
      return { disabled: true, reason: "Please select booking date" };
    }

    if (!booking.startTime || !booking.endTime) {
      return { disabled: true, reason: "Please select start and end time" };
    }

    // 🔴 INVALID DATE/TIME (example: backend rule mirrored)
    const start = new Date(`${booking.bookingDate}T${booking.startTime}`);
    const now = new Date();
    const ONE_DAY_IN_MS = 24 * 60 * 60 * 1000;

    if (start.getTime() - now.getTime() < ONE_DAY_IN_MS) {
      return {
        disabled: true,
        reason: "Booking must be done at least 24 hours before service time",
      };
    }

    if (!booking.addressLine1) {
      return { disabled: true, reason: "Please enter address" };
    }

    if (booking.guestCount < 1) {
      return { disabled: true, reason: "Guest count must be at least 1" };
    }

    if (booking.latitude === null || booking.longitude === null) {
      return { disabled: true, reason: "Please select location on map" };
    }

    // 🔴 SERVICE vs GUEST RULE
    if (
      booking.guestCount >= COOK_MAX_GUESTS &&
      booking.serviceCategory.includes("COOK")
    ) {
      return {
        disabled: true,
        reason: "Cook service is not allowed for 8 or more guests. Please choose Chef.",
      };
    }

    return { disabled: false, reason: "" };
  }, [booking]);


  return (
    <div className="max-w-3xl mx-auto p-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Booking Details</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <CitySelector
            booking={booking}
            cities={cities}
            isLoading={isLoading}
            dispatch={dispatch}
          />

          <Separator />

          <ServiceSelector
            selectedServices={booking.serviceCategory}
            dispatch={dispatch}
          />

          <Separator />

          <DateAndTime booking={booking} dispatch={dispatch} />

          <GuestInput booking={booking} dispatch={dispatch} />

          <AddressSection booking={booking} dispatch={dispatch} />

          <LocationPicker booking={booking} dispatch={dispatch} />

          <Separator />
          {validation.disabled && validation.reason && (
            <p className="text-red-500 text-sm font-medium">
              {validation.reason}
            </p>
          )}
          <Button
            className="w-full h-12 text-lg"
            disabled={validation.disabled}
            onClick={() => {
              // 🔴 VALIDATION HERE
              if (
                booking.guestCount >= COOK_MAX_GUESTS &&
                booking.serviceCategory.includes("COOK")
              ) {
                toast.error(
                  "For 10 or more guests, Cook service is not allowed. Please choose Chef."
                );
                return;
              }

              router.push("/user/booking/create/menu");
            }}
          >
            Continue
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

