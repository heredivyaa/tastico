"use client";

import {
  setBookingField,
  ServiceCategory,
} from "@/store/booking/booking.slice";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";
import TimePicker from "@/components/booking/TimePicker";


export function DateAndTime({ booking, dispatch }: any) {
  return (
    <>
      <div className="space-y-1">
        <Label>Date</Label>
        <Input
          type="date"
          value={booking.bookingDate ?? ""}
          onChange={(e) =>
            dispatch(
              setBookingField({
                key: "bookingDate",
                value: e.target.value,
              })
            )
          }
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TimePicker
          label="Start Time"
          value={booking.startTime}
          onChange={(time) => {
            dispatch(setBookingField({ key: "startTime", value: time }));
            dispatch(setBookingField({ key: "endTime", value: null }));
          }}
        />

        <TimePicker
          label="End Time"
          value={booking.endTime}
          minTime={booking.startTime}
          onChange={(time) =>
            dispatch(setBookingField({ key: "endTime", value: time }))
          }
        />
      </div>
    </>
  );
}