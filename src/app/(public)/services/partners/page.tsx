"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";

import { cityService } from "@/services/city.service";
import axios from "axios";


export default function PartnersPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const cityId = searchParams.get("cityId") ?? "";

  const [partners, setPartners] = useState<any[]>([]);
  const [cities, setCities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ---------------- LOAD CITIES ----------------
  useEffect(() => {
    async function loadCities() {
      const res = await cityService.list();
      setCities(res.data.cities ?? []);
    }
    loadCities();
  }, []);

  // ---------------- LOAD PARTNERS ----------------
  useEffect(() => {
    async function loadPartners() {
      try {
        setLoading(true);

        const res = await axios.get('/api/services/partner/list');
        

        setPartners(res.data.partners ?? []);
      } catch (err) {
        console.error("Partner list error", err);
      } finally {
        setLoading(false);
      }
    }

    loadPartners();
  }, [cityId]);

  function updateCity(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    value ? params.set("cityId", value) : params.delete("cityId");

    router.replace(`/services/partners?${params.toString()}`, {
      scroll: false,
    });
  }

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 bg-white">

      {/* ---------------- HEADER ---------------- */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Available Staff</h1>

        <select
          className="border p-2 rounded"
          value={cityId}
          onChange={(e) => updateCity(e.target.value)}
        >
          <option value="">All Cities</option>
          {cities.map((c: any) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* ---------------- PARTNERS GRID ---------------- */}
      <div className="grid md:grid-cols-4 gap-6">
        {partners.map((p) => (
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
