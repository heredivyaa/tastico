"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

/* ---------------- CONSTANTS ---------------- */
const HOURS = Array.from({ length: 24 }, (_, i) =>
  i.toString().padStart(2, "0")
);

const MINUTES = ["00", "30"];

const buildTime = (h?: string, m?: string) =>
  h && m ? `${h}:${m}` : null;

const timeToMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

interface TimePickerProps {
  label: string;
  value: string | null;
  minTime?: string | null; // for end time validation
  onChange: (time: string | null) => void;
}

export default function TimePicker({
  label,
  value,
  minTime,
  onChange,
}: TimePickerProps) {
  const [hour, setHour] = useState<string>();
  const [minute, setMinute] = useState<string>();

  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      <div className="flex gap-2">
        {/* HOUR */}
        <Select
          value={hour}
          onValueChange={(h) => {
            setHour(h);
            const t = buildTime(h, minute);

            if (t && minTime && timeToMinutes(t) <= timeToMinutes(minTime)) {
              alert("End time must be after start time");
              return;
            }

            if (t) onChange(t);
          }}
        >
          <SelectTrigger className="w-24">
            <SelectValue placeholder="HH" />
          </SelectTrigger>
          <SelectContent className="bg-gray-50">
            {HOURS.map((h) => (
              <SelectItem key={h} value={h}>
                {h}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* MINUTE */}
        <Select
          value={minute}
          onValueChange={(m) => {
            setMinute(m);
            const t = buildTime(hour, m);

            if (t && minTime && timeToMinutes(t) <= timeToMinutes(minTime)) {
              alert("End time must be after start time");
              return;
            }

            if (t) onChange(t);
          }}
        >
          <SelectTrigger className="w-24">
            <SelectValue placeholder="MM" />
          </SelectTrigger>
          <SelectContent>
            {MINUTES.map((m) => (
              <SelectItem key={m} value={m}>
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
