
"use client";

import {
  setBookingField,
} from "@/store/booking/booking.slice";


/* shadcn ui */
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";




export function AddressSection({ booking, dispatch }: any) {
  return (
    <>
      <div className="space-y-2">
        <Label>Full Address</Label>
        <Input
          value={booking.addressLine2}
          onChange={(e) =>
            dispatch(
              setBookingField({
                key: "addressLine2",
                value: e.target.value,
              })
            )
          }
        />
      </div>

      <div className="space-y-2">
        <Label>Land Mark</Label>
        <Input
          value={booking.addressLine1}
          onChange={(e) =>
            dispatch(
              setBookingField({
                key: "addressLine1",
                value: e.target.value,
              })
            )
          }
        />
      </div>
    </>
  );
}
