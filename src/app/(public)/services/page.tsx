"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import api from "@/lib/api";

export default function ServicesOverviewPage() {
  const [partners, setPartners] = useState<any[]>([]);
  const [menus, setMenus] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOverview() {
      try {
        const res = await api.get("/services/overview");

        setPartners(res.data.partners || []);
        setMenus(res.data.menus || []);
        setEvents(res.data.events || []);
      } catch (err) {
        console.error("Overview load error", err);
      } finally {
        setLoading(false);
      }
    }

    loadOverview();
  }, []);

  if (loading) return <p className="p-6">Loading...</p>;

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
        </div>
      </section>

      {/* ---------------- PARTNERS PREVIEW ---------------- */}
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

      {/* ---------------- MENUS PREVIEW ---------------- */}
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

      {/* ---------------- EVENTS PREVIEW ---------------- */}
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
