"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  setBookingField,
  toggleServiceCategory,
  ServiceCategory,
} from "@/store/booking/booking.slice";
import { useRouter } from "next/navigation";
import MapPicker from "@/components/MapPicker";

/* ---------------- CONSTANTS ---------------- */
const DEFAULT_LAT = 28.6139; // Delhi
const DEFAULT_LNG = 77.209;

/* ---------------- SERVICES ---------------- */
const SERVICES: { label: string; value: ServiceCategory }[] = [
  { label: "Chef", value: "CHEF" },
  { label: "Cook", value: "COOK" },
  { label: "Bartender", value: "BARTENDER" },
  { label: "Waiter", value: "WAITER" },
  { label: "Cleaner", value: "CLEANER" },
];

export default function BookingDetailsPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const booking = useSelector((state: RootState) => state.booking);

  const selectedServices = booking.serviceCategory;

  const isDisabled =
    selectedServices.length === 0 ||
    !booking.bookingDate ||
    !booking.startTime ||
    !booking.endTime ||
    !booking.addressLine1 ||
    booking.guestCount < 1;

  /* ---------------- AUTO LOCATION ---------------- */
  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        dispatch(
          setBookingField({
            key: "latitude",
            value: pos.coords.latitude,
          })
        );
        dispatch(
          setBookingField({
            key: "longitude",
            value: pos.coords.longitude,
          })
        );
      },
      () => alert("Unable to fetch location")
    );
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6 bg-amber-50">
      <h1 className="text-2xl font-bold">Booking Details</h1>

      {/* ---------------- SERVICE ---------------- */}
      <div>
        <p className="font-semibold mb-2">Service</p>

        <div className="flex gap-2 flex-wrap">
          {SERVICES.map((s) => {
            const isActive = selectedServices.includes(s.value);

            return (
              <button
                key={s.value}
                type="button"
                className={`px-4 py-2 border rounded transition
                  ${isActive ? "bg-black text-white" : "bg-white"}
                `}
                onClick={() => dispatch(toggleServiceCategory(s.value))}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ---------------- DATE & TIME ---------------- */}
      <div className="grid grid-cols-3 gap-4">
        <input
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

        <input
          type="time"
          value={booking.startTime ?? ""}
          onChange={(e) =>
            dispatch(
              setBookingField({
                key: "startTime",
                value: e.target.value,
              })
            )
          }
        />

        <input
          type="time"
          value={booking.endTime ?? ""}
          onChange={(e) =>
            dispatch(
              setBookingField({
                key: "endTime",
                value: e.target.value,
              })
            )
          }
        />
      </div>

      {/* ---------------- GUEST COUNT ---------------- */}
      <input
        type="number"
        min={1}
        value={booking.guestCount}
        onChange={(e) =>
          dispatch(
            setBookingField({
              key: "guestCount",
              value: Number(e.target.value),
            })
          )
        }
      />

      {/* ---------------- ADDRESS ---------------- */}
      <input
        placeholder="Address Line 1"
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

      <input
        placeholder="Address Line 2"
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

      {/* ---------------- MAP PICKER ---------------- */}
      <div className="space-y-2">
        <p className="font-semibold">Select Location on Map</p>

        <MapPicker
          lat={booking.latitude ?? DEFAULT_LAT}
          lng={booking.longitude ?? DEFAULT_LNG}
          onChange={(lat, lng) => {
            dispatch(setBookingField({ key: "latitude", value: lat }));
            dispatch(setBookingField({ key: "longitude", value: lng }));
          }}
        />

        <button
          type="button"
          onClick={detectLocation}
          className="px-4 py-2 border rounded"
        >
          📍 Use Current Location
        </button>

        {booking.latitude && booking.longitude && (
          <p className="text-sm text-gray-600">
            Location set: {booking.latitude.toFixed(5)},{" "}
            {booking.longitude.toFixed(5)}
          </p>
        )}
      </div>

      {/* ---------------- CONTINUE ---------------- */}
      <button
        disabled={isDisabled}
        onClick={() => router.push("/user/booking/create/menu")}
        className="bg-black text-white px-6 py-3 rounded disabled:opacity-50"
      >
        Continue
      </button>
    </div>
  );
}
