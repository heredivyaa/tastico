"use client";

import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { setBookingField } from "@/store/booking/booking.slice";
import { useCities } from "@/hooks/useCities";
import { City } from "@/types/city";

export default function CityPage() {
  const { data, isLoading } = useCities();
  const dispatch = useDispatch();
  const router = useRouter();

  const cities: City[] = data?.cities ?? [];

  if (isLoading) return <p>Loading cities...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 border">
      <h1 className="text-2xl font-bold mb-6 mt-10">Select City</h1>

      <div className="grid grid-cols-2 gap-4">
        {cities.map((city: City) => (
          <button
            key={city.id}
            className="border p-4 rounded"
            onClick={() => {
              dispatch(
                setBookingField({
                  key: "cityId",
                  value: city.id,
                })
              );
              router.push("/user/booking/create/details");
            }}
          >
            {city.name}
          </button>
        ))}
      </div>
    </div>
  );
}
