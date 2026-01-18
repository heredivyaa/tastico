"use client";

import {
  setBookingField,
} from "@/store/booking/booking.slice";
import MapPicker from "@/components/MapPicker";

/* shadcn ui */
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

/* ---------------- CONSTANTS ---------------- */
const DEFAULT_LAT = 28.6139;
const DEFAULT_LNG = 77.209;



export function LocationPicker({ booking, dispatch }: any) {
  const detectLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        dispatch(setBookingField({ key: "latitude", value: pos.coords.latitude }));
        dispatch(setBookingField({ key: "longitude", value: pos.coords.longitude }));
      },
      () => alert("Unable to fetch location")
    );
  };

  return (
    <div className="space-y-3">
      <Label>Location</Label>
      <Button variant="outline" onClick={detectLocation}>
        📍 Use Current Location
      </Button>

      <MapPicker
        lat={booking.latitude ?? DEFAULT_LAT}
        lng={booking.longitude ?? DEFAULT_LNG}
        onChange={(lat, lng) => {
          dispatch(setBookingField({ key: "latitude", value: lat }));
          dispatch(setBookingField({ key: "longitude", value: lng }));
        }}
      />
    </div>
  );
}
