"use client";

import Link from "next/link";
import Image from "next/image";

import { useServicesOverview } from "@/hooks/services/useServicesOverview";

export default function ServicesOverviewPage() {
  const {
    data,
    isLoading,
    isError,
  } = useServicesOverview();


  if (isLoading) return <p className="p-6">Loading...</p>;
  if (isError) return <p className="p-6 text-red-600">Failed to load data</p>;

  const partners = data?.partners ?? [];
  const menus = data?.menus ?? [];
  const events = data?.events ?? [];

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-14 bg-white">

      {/* ---------------- HERO ---------------- */}
      <section className="space-y-4">
        <h1 className="text-3xl font-bold">
          Professional Services for Every Occasion
        </h1>
        <p className="text-gray-600 max-w-2xl">
          Hire experienced chefs, cooks, bartenders, waiters and cleaners
          near you. Browse menus, staff and events, then book instantly.
        </p>

        <div className="flex gap-4">
          <Link
            href="/services/menus"
            className="px-5 py-2 bg-black text-white rounded"
          >
            Browse Menus
          </Link>

          <Link
            href="/services/events"
            className="px-5 py-2 border rounded"
          >
            Browse Events
          </Link>
          <Link
            href="/user/booking/create"
            className="px-5 py-2 border rounded"
          >
            Create Booking
          </Link>
        </div>
      </section>

      {/* ---------------- PARTNERS ---------------- */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Available Staff</h2>
          <Link href="/services/partners" className="text-sm text-blue-600">
            View All
          </Link>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {partners.map((p) => (
            <Link
              key={p.id}
              href={`/services/partners/${p.id}`}
              className="border rounded-xl p-4 text-center hover:shadow"
            >
              <Image
                src={p.user?.userImage?.url || "/placeholder.png"}
                alt={p.user?.name}
                width={80}
                height={80}
                className="rounded-full mx-auto object-cover"
              />
              <h3 className="mt-2 font-semibold">{p.user?.name}</h3>
              <p className="text-sm">
                {p.yearsOfExperience || 0} yrs experience
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- MENUS ---------------- */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Popular Menus</h2>
          <Link href="/services/menus" className="text-sm text-blue-600">
            View All
          </Link>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {menus.map((m) => (
            <Link
              key={m.id}
              href={`/services/menus/${m.id}`}
              className="border rounded-xl p-4 hover:shadow"
            >
              <Image
                src={m.image?.url || "/placeholder.png"}
                alt={m.name}
                width={300}
                height={200}
                className="rounded h-32 w-full object-cover"
              />
              <h3 className="mt-2 font-semibold">{m.name}</h3>
              <p className="text-sm">₹{m.price}</p>
              <p className="text-xs text-gray-500">
                {m.category?.name} • {m.cuisine?.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- EVENTS ---------------- */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Events</h2>
          <Link href="/services/events" className="text-sm text-blue-600">
            View All
          </Link>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {events.map((e) => (
            <Link
              key={e.id}
              href={`/services/events/${e.id}`}
              className="border rounded-xl p-4 hover:shadow"
            >
              <Image
                src={e.image?.url || "/placeholder.png"}
                alt={e.name}
                width={300}
                height={200}
                className="rounded h-32 w-full object-cover"
              />
              <h3 className="mt-2 font-semibold">{e.name}</h3>
              <p className="text-sm">₹{e.price}</p>
              {e.description && (
                <p className="text-xs text-gray-500 line-clamp-2">
                  {e.description}
                </p>
              )}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
