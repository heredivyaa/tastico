"use client";

import { setBookingField } from "@/store/booking/booking.slice";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import TimePicker from "@/components/booking/TimePicker";

export function DateAndTime({ booking, dispatch }: any) {
  return (
    <>
      {/* DATE */}
      <div className="space-y-1">
        <Label className="text-sm font-medium text-foreground">
          Date
        </Label>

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
          className="
            bg-background text-foreground
            border-border
            focus-visible:ring-ring
          "
        />
      </div>

      {/* TIME */}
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
