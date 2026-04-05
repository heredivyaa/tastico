"use client";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setBookingField, ServiceCategory } from "@/store/booking/booking.slice";
import { useRouter } from "next/navigation";
import { addHours, isBefore, parse } from "date-fns";
import { useCities } from "@/hooks/useCities";
import { City } from "@/types/city";

/* shadcn ui */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

import { useEffect, useMemo, useRef } from "react";

/* ---------------- CONSTANTS ---------------- */
const COOK_MAX_GUESTS = 6;
const MIN_LEAD_TIME_HOURS = 6;

/* ---------------- GUEST INPUT ---------------- */
function GuestInput({ booking, dispatch }: any) {
  return (
    <div className="space-y-2">
      <Label>Guests (Upto 5 yrs old not counted)</Label>

      <Select
        value={booking.guestCount?.toString() || ""}
        onValueChange={(val) => {
          dispatch(
            setBookingField({
              key: "guestCount",
              value: Number(val),
            })
          );
        }}
      >
        <SelectTrigger className="w-24 bg-primary-foreground">
          <SelectValue placeholder="Select number of guests" />
        </SelectTrigger>
        <SelectContent className="text-center bg-primary-foreground">
          {Array.from({ length: 150 }, (_, i) => i + 1).map((num) => (
            <SelectItem key={num} value={num.toString()}>
              {num}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/* ---------------- MAIN PAGE ---------------- */
export default function BookingDetailsPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const booking = useSelector((state: RootState) => state.booking);

  const { data, isLoading } = useCities();
  const cities: City[] = data?.cities ?? [];

  const isWaiterOrCleanerOnly = useMemo(() => {
    return (
      booking.serviceCategory.every((s: any) => s === "WAITER" || s === "CLEANER") &&
      booking.serviceCategory.length > 0
    );
  }, [booking.serviceCategory]);

  /* Auto-select CHEF when guests > 6 */
  useEffect(() => {
    if (booking.guestCount > 6) {
      const hasCook = booking.serviceCategory.includes("COOK");
      const hasChef = booking.serviceCategory.includes("CHEF");
      if (hasCook || !hasChef) {
        // Replace COOK with CHEF, or add CHEF if nothing food-related selected
        const withoutCook = booking.serviceCategory.filter(
          (s: string) => s !== "COOK"
        ) as ServiceCategory[];
        const updated: ServiceCategory[] = withoutCook.includes("CHEF")
          ? withoutCook
          : ["CHEF" as ServiceCategory, ...withoutCook];
        dispatch(setBookingField({ key: "serviceCategory", value: updated }));
      }
    }
  }, [booking.guestCount]);

  /* ---------------- PURE VALIDATION (NO SIDE EFFECTS) ---------------- */
  const validation = useMemo(() => {
    if (!booking.cityId)
      return { disabled: true, reason: "Please select a city" };

    if (booking.serviceCategory.length === 0)
      return { disabled: true, reason: "Please select a service" };

    if (!booking.bookingDate)
      return { disabled: true, reason: "Please select booking date" };

    if (!booking.startTime || !booking.endTime)
      return { disabled: true, reason: "Please select start and end time" };

// No longer disabling here, so we can show toast on click

    if (!booking.addressLine1)
      return { disabled: true, reason: "Please enter address" };

    if (!isWaiterOrCleanerOnly && booking.guestCount < 1)
      return { disabled: true, reason: "Guest count must be at least 1" };

    if (booking.latitude === null || booking.longitude === null)
      return { disabled: true, reason: "Please select location on map" };

    if (
      booking.guestCount > COOK_MAX_GUESTS &&
      booking.serviceCategory.includes("COOK")
    ) {
      return {
        disabled: true,
        reason:
          "Cook service is not allowed for more than 6 guests. Chef has been auto-selected.",
      };
    }

    return { disabled: false, reason: "" };
  }, [booking, isWaiterOrCleanerOnly]);

  const handleContinue = () => {
    if (validation.disabled) return;

    // Check 6 hours lead time for specific toast
    try {
      const selectedStart = parse(
        `${booking.bookingDate} ${booking.startTime}`,
        "yyyy-MM-dd hh:mm a",
        new Date()
      );
      const minLeadTime = addHours(new Date(), MIN_LEAD_TIME_HOURS);

      if (isNaN(selectedStart.getTime()) || isBefore(selectedStart, minLeadTime)) {
        toast.error("Minimum 6 hours lead time required");
        return;
      }
    } catch (err) {
      toast.error("Invalid date or time format");
      return;
    }

    router.push("/user/booking/create/menu");
  };


  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen max-w-3xl mx-auto p-2">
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

          {/* Guest Input - Hidden if only Waiter/Cleaner */}
          {!isWaiterOrCleanerOnly && <GuestInput booking={booking} dispatch={dispatch} />}

          <AddressSection booking={booking} dispatch={dispatch} />

          <LocationPicker booking={booking} dispatch={dispatch} />

          <Separator />

          {/* 🔴 ERROR MESSAGE ABOVE BUTTON */}
          {validation.disabled && validation.reason && (
            <p className=" text-sm font-medium">
              {validation.reason}
            </p>
          )}

          <Button
            className="w-full h-12 text-lg"
            disabled={validation.disabled}
            onClick={handleContinue}
          >
            Continue
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
