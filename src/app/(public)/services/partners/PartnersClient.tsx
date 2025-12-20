"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";

import { useCities } from "@/hooks/useCities";
import { usePartners } from "@/hooks/services/partner/usePartners";
import { City } from "@/types/city";
import { Spinner } from "@/components/ui/spinner";

export default function PartnersClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const cityId = searchParams.get("cityId") ?? "";

  const { data, isLoading: citiesLoading } = useCities();
  const cities: City[] = data?.cities ?? [];

  const {
    data: partners = [],
    isLoading: partnersLoading,
  } = usePartners(cityId);

  function updateCity(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    value ? params.set("cityId", value) : params.delete("cityId");

    router.replace(`/services/partners?${params.toString()}`, {
      scroll: false,
    });
  }

  if (citiesLoading || partnersLoading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <Spinner size={40} />
      </div>
    );
  }

  return (
    <section className="bg-primary py-24">
      <div className="max-w-7xl mx-auto px-6 space-y-12">

        {/* ================= HEADER ================= */}
        <div className="bg-card border border-white/20 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-lg">
          <h1 className="text-2xl font-bold text-card-foreground">
            Available Staff
          </h1>

          <select
            className="
              bg-background
              border border-border
              rounded-lg
              px-4 py-2
              text-sm
              text-foreground
              focus:outline-none
              focus:ring-2
              focus:ring-primary
            "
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

        {/* ================= GRID ================= */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {partners.map((p: any) => (
            <Link
              key={p.id}
              href={`/services/partners/${p.id}`}
              className="
                bg-card text-card-foreground
                rounded-2xl p-6
                border border-white/20
                text-center
                transition-all
                hover:-translate-y-1
                hover:shadow-2xl
              "
            >
              <Image
                src={p.user?.userImage?.url || "/placeholder.png"}
                alt={p.user?.name || "Staff"}
                width={90}
                height={90}
                unoptimized
                className="rounded-full mx-auto object-cover border-4 border-primary"
              />

              <h3 className="mt-3 font-semibold">
                {p.user?.name}
              </h3>

              <p className="text-sm text-muted-foreground">
                {p.yearsOfExperience || 0} yrs experience
              </p>
            </Link>
          ))}
        </div>

        {/* ================= EMPTY STATE ================= */}
        {!partners.length && (
          <p className="text-center text-primary-foreground/70">
            No staff available for this city
          </p>
        )}

      </div>
    </section>
  );
}
