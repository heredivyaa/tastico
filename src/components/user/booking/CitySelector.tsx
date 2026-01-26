"use client";

import { setBookingField } from "@/store/booking/booking.slice";
import { City } from "@/types/city";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function CitySelector({
  booking,
  cities,
  isLoading,
  dispatch,
}: {
  booking: any;
  cities: City[];
  isLoading: boolean;
  dispatch: any;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-foreground">
        City
      </Label>

      <Select
        value={booking.cityId ?? ""}
        onValueChange={(value) =>
          dispatch(setBookingField({ key: "cityId", value }))
        }
      >
        <SelectTrigger className="bg-background text-foreground border-border">
          <SelectValue placeholder="Select city" />
        </SelectTrigger>

        <SelectContent
          className="
            bg-card text-card-foreground
            border border-border
            shadow-lg
          "
        >
          {isLoading ? (
            <SelectItem value="loading" disabled>
              Loading…
            </SelectItem>
          ) : (
            cities.map((city: City) => (
              <SelectItem
                key={city.id}
                value={city.id}
                className="cursor-pointer focus:bg-muted"
              >
                {city.name}
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </div>
  );
}
