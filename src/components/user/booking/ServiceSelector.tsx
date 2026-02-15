"use client";

import {
  setBookingField,
  toggleServiceCategory,
  ServiceCategory,
} from "@/store/booking/booking.slice";


/* shadcn ui */
import { Button } from "@/components/ui/button";

import { Label } from "@/components/ui/label";


/* ---------------- SERVICES ---------------- */
const SERVICES: { label: string; value: ServiceCategory }[] = [
  { label: "Chef", value: "CHEF" },
  { label: "Cook", value: "COOK" },
  { label: "Bartender", value: "BARTENDER" },
  { label: "Waiter", value: "WAITER" },
  { label: "Cleaner", value: "CLEANER" },
  { label: "Singer", value: "SINGER" },
];



export function ServiceSelector({ selectedServices, dispatch }: any) {
  const handleServiceClick = (service: ServiceCategory) => {
    const isSelected = selectedServices.includes(service);

    /* ---------------- SINGER LOGIC ---------------- */

    // If Singer clicked
    if (service === "SINGER") {
      dispatch(
        setBookingField({
          key: "serviceCategory",
          value: isSelected ? [] : ["SINGER"],
        })
      );
      return;
    }

    // If Singer is already selected and user clicks another service
    if (selectedServices.includes("SINGER")) {
      dispatch(
        setBookingField({
          key: "serviceCategory",
          value: [service],
        })
      );
      return;
    }

    /* ---------------- CHEF / COOK LOGIC ---------------- */

    if (service === "CHEF") {
      dispatch(
        setBookingField({
          key: "serviceCategory",
          value: isSelected ? [] : ["CHEF"],
        })
      );
      return;
    }

    if (service === "COOK") {
      dispatch(
        setBookingField({
          key: "serviceCategory",
          value: isSelected ? [] : ["COOK"],
        })
      );
      return;
    }

    /* ---------------- NORMAL TOGGLE ---------------- */

    dispatch(toggleServiceCategory(service));
  };

  return (
    <div className="space-y-2">
      <Label>Service</Label>
      <div className="flex flex-wrap gap-2">
        {SERVICES.map((s) => {
          const active = selectedServices.includes(s.value);

          return (
            <Button
              key={s.value}
              variant={active ? "default" : "outline"}
              onClick={() => handleServiceClick(s.value)}
            >
              {s.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
