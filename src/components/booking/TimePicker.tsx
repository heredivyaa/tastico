"use client";

import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  minTime?: string | null;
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

  /* ---------------- SYNC FROM VALUE ---------------- */
  useEffect(() => {
    if (value) {
      const [h, m] = value.split(":");
      setHour(h);
      setMinute(m);
    }
  }, [value]);

  /* ---------------- VALIDATE ---------------- */
  const handleChange = (h?: string, m?: string) => {
    const t = buildTime(h, m);
    if (!t) return;

    if (minTime && timeToMinutes(t) <= timeToMinutes(minTime)) {
      return; // silent fail (UX handled by parent validation)
    }

    onChange(t);
  };

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-foreground">
        {label}
      </Label>

      <div className="flex gap-2">
        {/* HOUR */}
        <Select
          value={hour}
          onValueChange={(h) => {
            setHour(h);
            handleChange(h, minute);
          }}
        >
          <SelectTrigger
            className="
              w-24
              bg-background text-foreground
              border-border
              focus-visible:ring-ring
            "
          >
            <SelectValue placeholder="HH" />
          </SelectTrigger>

          <SelectContent
            className="
              bg-card text-foreground
              border-border
            "
          >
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
            handleChange(hour, m);
          }}
        >
          <SelectTrigger
            className="
              w-24
              bg-background text-foreground
              border-border
              focus-visible:ring-ring
            "
          >
            <SelectValue placeholder="MM" />
          </SelectTrigger>

          <SelectContent
            className="
              bg-card text-foreground
              border-border
            "
          >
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
