
"use client";


import {
  setBookingField,
} from "@/store/booking/booking.slice";

import { City } from "@/types/city";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";




export function CitySelector({ booking, cities, isLoading, dispatch }: any) {
  return (
    <div className="space-y-2">
      <Label>City</Label>
      <Select
        value={booking.cityId ?? ""}
        onValueChange={(value) =>
          dispatch(setBookingField({ key: "cityId", value }))
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Select city" />
        </SelectTrigger>
        <SelectContent className="bg-white">
          {isLoading ? (
            <SelectItem value="loading" disabled>
              Loading...
            </SelectItem>
          ) : (
            cities.map((city: City) => (
              <SelectItem key={city.id} value={city.id}>
                {city.name}
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </div>
  );
}