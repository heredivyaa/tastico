"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";

import { useCities } from "@/hooks/useCities";
import { usePartners } from "@/hooks/services/partner/usePartners";
import { City } from "@/types/city"; // ✅ frontend-safe type

export default function PartnersClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ✅ FIX 1: define cityId
  const cityId = searchParams.get("cityId") ?? "";

  // ✅ FIX 2: correct destructuring
  const {
    data,
    isLoading: citiesLoading,
  } = useCities();

  // ✅ FIX 3: safe normalization (same pattern as CitiesSection)
  const cities: City[] = data?.cities ?? [];

  const {
    data: partners = [],
    isLoading: partnersLoading,
  } = usePartners(cityId);

  console.log(partners);

  function updateCity(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    value ? params.set("cityId", value) : params.delete("cityId");

    router.replace(`/services/partners?${params.toString()}`, {
      scroll: false,
    });
  }

  // ✅ FIX 4: correct loading check
  if (citiesLoading || partnersLoading) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 bg-white">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Available Staff</h1>

        <select
          className="border p-2 rounded"
          value={cityId}
          onChange={(e) => updateCity(e.target.value)}
        >
          <option value="">All Cities</option>
          {cities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-4 gap-6">
        {partners.map((p: any) => (
          <Link
            key={p.id}
            href={`/services/partners/${p.id}`}
            className="border rounded-xl p-4 text-center hover:shadow"
          >
            <Image
              src={p.user?.userImage?.url || "/placeholder.png"}
              alt={p.user?.name || "Staff"}
              width={80}
              height={80}
              unoptimized
              className="rounded-full mx-auto object-cover"
            />

            <h3 className="mt-2 font-semibold">{p.user?.name}</h3>

            <p className="text-sm text-gray-600">
              {p.yearsOfExperience || 0} yrs experience
            </p>
          </Link>
        ))}
      </div>

      {!partners.length && (
        <p className="text-center text-gray-500">
          No staff available for this city
        </p>
      )}
    </div>
  );
}
