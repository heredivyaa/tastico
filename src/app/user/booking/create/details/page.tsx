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
import { useCities } from "@/hooks/useCities";
import { City } from "@/types/city";

/* shadcn ui */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

import TimePicker from "@/components/booking/TimePicker";

/* ---------------- CONSTANTS ---------------- */
const DEFAULT_LAT = 28.6139;
const DEFAULT_LNG = 77.209;

/* ---------------- SERVICES ---------------- */
const SERVICES: { label: string; value: ServiceCategory }[] = [
  { label: "Chef", value: "CHEF" },
  { label: "Cook", value: "COOK" },
  { label: "Bartender", value: "BARTENDER" },
  { label: "Waiter", value: "WAITER" },
  { label: "Cleaner", value: "CLEANER" },
];



function CitySelector({ booking, cities, isLoading, dispatch }: any) {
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

function ServiceSelector({ selectedServices, dispatch }: any) {
  const handleServiceClick = (service: ServiceCategory) => {
    // Make CHEF and COOK mutually exclusive
    if (service === "CHEF") {
      dispatch(
        setBookingField({
          key: "serviceCategory",
          value: selectedServices.includes("CHEF") ? [] : ["CHEF"],
        })
      );
      return;
    }

    if (service === "COOK") {
      dispatch(
        setBookingField({
          key: "serviceCategory",
          value: selectedServices.includes("COOK") ? [] : ["COOK"],
        })
      );
      return;
    }

    // Other services behave normally (toggle)
    dispatch(toggleServiceCategory(service));
  };

  return (
    <div className="space-y-2">
      <Label>Service</Label>
      <div className="flex flex-wrap gap-2">
        {SERVICES.map((s) => {
          const active = selectedServices.includes(s.value);

          return (
            <Button
              key={s.value}
              variant={active ? "default" : "outline"}
              onClick={() => handleServiceClick(s.value)}
            >
              {s.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}



function DateAndTime({ booking, dispatch }: any) {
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


function GuestInput({ booking, dispatch }: any) {
  return (
    <div className="space-y-2">
      <Label>Guests</Label>
      <Input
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
    </div>
  );
}


function AddressSection({ booking, dispatch }: any) {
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


function LocationPicker({ booking, dispatch }: any) {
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



export default function BookingDetailsPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const booking = useSelector((state: RootState) => state.booking);

  const { data, isLoading } = useCities();
  const cities: City[] = data?.cities ?? [];

  const isDisabled =
    !booking.cityId ||
    booking.serviceCategory.length === 0 ||
    !booking.bookingDate ||
    !booking.startTime ||
    !booking.endTime ||
    !booking.addressLine1 ||
    booking.guestCount < 1 ||
    booking.latitude === null ||
    booking.longitude === null;

  return (
    <div className="max-w-3xl mx-auto p-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Booking Details</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <CitySelector
            booking={booking}
            cities={cities}
            isLoading={isLoading}
            dispatch={dispatch}
          />

          <Separator />

          <ServiceSelector
            selectedServices={booking.serviceCategory}
            dispatch={dispatch}
          />

          <Separator />

          <DateAndTime booking={booking} dispatch={dispatch} />

          <GuestInput booking={booking} dispatch={dispatch} />

          <AddressSection booking={booking} dispatch={dispatch} />

          <LocationPicker booking={booking} dispatch={dispatch} />

          <Separator />

          <Button
            className="w-full h-12 text-lg"
            disabled={isDisabled}
            onClick={() => router.push("/user/booking/create/menu")}
          >
            Continue
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

