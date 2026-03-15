"use client";

import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { setBookingField } from "@/store/booking/booking.slice";

// shadcn/ui
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function DateAndTime({ booking, dispatch }: any) {
  /* ---------- TIME OPTIONS ---------- */
  const hours = Array.from({ length: 12 }, (_, i) =>
    String(i + 1).padStart(2, "0")
  );
  const minutes = ["00", "15", "30", "45"];
  const periods = ["AM", "PM"];

  const buildTime = (
    h?: string,
    m?: string,
    p?: string
  ) => `${h || "01"}:${m || "00"} ${p || "AM"}`;

  const splitTime = (time?: string | null) =>
    time ? time.split(/[: ]/) : ["", "", ""];

  /* ---------- UI ---------- */
  return (
    <div className="space-y-6">
      {/* DATE */}
      <div className="space-y-1 ">
        <Label>Date</Label>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal"
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {booking.bookingDate
                ? format(new Date(booking.bookingDate), "PPP")
                : "Pick a date"}
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-auto p-0 card">
            <Calendar
              mode="single"
              selected={
                booking.bookingDate
                  ? new Date(booking.bookingDate)
                  : undefined
              }
              onSelect={(date) => {
                if (date) {
                  dispatch(
                    setBookingField({
                      key: "bookingDate",
                      value: format(date, "yyyy-MM-dd"),
                    })
                  );
                }
              }}
              disabled={(date) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return date < today;
              }}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* TIME */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* START TIME */}
        <TimeBlock
          label="Start Time"
          value={booking.startTime}
          hours={hours}
          minutes={minutes}
          periods={periods}
          onChange={(time: string) => {
            dispatch(setBookingField({ key: "startTime", value: time }));
            dispatch(setBookingField({ key: "endTime", value: null }));
          }}
          buildTime={buildTime}
          splitTime={splitTime}
        />

        {/* END TIME */}
        <TimeBlock
          label="End Time"
          value={booking.endTime}
          hours={hours}
          minutes={minutes}
          periods={periods}
          onChange={(time: string) =>
            dispatch(setBookingField({ key: "endTime", value: time }))
          }
          buildTime={buildTime}
          splitTime={splitTime}
        />
      </div>
    </div>
  );
}

/* ================= SUB COMPONENT ================= */

function TimeBlock({
  label,
  value,
  hours,
  minutes,
  periods,
  onChange,
  buildTime,
  splitTime,
}: any) {
  const [h, m, p] = splitTime(value);

  return (
    <div className="space-y-1">
      <Label>{label}</Label>

      <div className="flex gap-2">
        {/* HOUR */}
        <Select
          value={h}
          onValueChange={(hour) =>
            onChange(buildTime(hour, m, p))
          }
        >
          <SelectTrigger className="w-[80px]">
            <SelectValue placeholder="HH" />
          </SelectTrigger>
          <SelectContent className="card">
            {hours.map((h: string) => (
              <SelectItem key={h} value={h}>
                {h}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* MINUTES */}
        <Select
          value={m}
          onValueChange={(min) =>
            onChange(buildTime(h, min, p))
          }
        >
          <SelectTrigger className="w-[80px]">
            <SelectValue placeholder="MM" />
          </SelectTrigger>
          <SelectContent className="card">
            {minutes.map((m: string) => (
              <SelectItem key={m} value={m}>
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* AM / PM */}
        <Select
          value={p}
          onValueChange={(period) =>
            onChange(buildTime(h, m, period))
          }
        >
          <SelectTrigger className="w-[80px]">
            <SelectValue placeholder="AM" />
          </SelectTrigger>
          <SelectContent className="card">
            {periods.map((p: string) => (
              <SelectItem key={p} value={p}>
                {p}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
