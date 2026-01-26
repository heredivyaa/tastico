"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useServicesOverview } from "@/hooks/services/useServicesOverview";
import { Spinner } from "@/components/ui/spinner";
import PartnerCard from "@/components/services/PartnerCard";
import MenuCard from "@/components/services/MenuCard";
import EventCard from "@/components/services/EventCard";

export default function ServicesOverviewPage() {
  const { data, isLoading, isError } = useServicesOverview();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size={60} className="text-primary" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">
          Failed to load data
        </p>
      </div>
    );
  }

  const partners = data?.partners ?? [];
  const menus = data?.menus ?? [];
  const events = data?.events ?? [];

  return (
    <div className="min-h-screen bg-background py-10">

      {/* ================= CONTAINER ================= */}
      <div className="max-w-7xl mx-auto px-6 space-y-14">

        {/* ================= HERO ================= */}
        <section className="text-center space-y-5">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Professional Services for Every Occasion
          </h1>

          <p className="max-w-2xl mx-auto text-muted-foreground">
            Hire verified chefs, cooks, bartenders, waiters and cleaners.
            Premium hospitality delivered to your home.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/services/menus">Browse Menus</Link>
            </Button>

            <Button size="lg" asChild>
              <Link href="/services/events">Browse Events</Link>
            </Button>

            <Button size="lg" asChild>
              <Link href="/user/booking/create">Create Booking</Link>
            </Button>
          </div>
        </section>

        {/* ================= EVENTS ================= */}
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-foreground">
              Events
            </h2>
            <Link
              href="/services/events"
              className="text-primary underline-offset-4 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {events.map((event: any) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          {!events.length && (
            <p className="text-center text-muted-foreground">
              No events available at the moment
            </p>
          )}
        </section>

        {/* ================= MENUS ================= */}
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-foreground">
              Popular Menus
            </h2>
            <Link
              href="/services/menus"
              className="text-primary underline-offset-4 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {menus.map((menu: any) => (
              <MenuCard key={menu.id} menu={menu} />
            ))}
          </div>

          {!menus.length && (
            <p className="text-center text-muted-foreground">
              No menus found
            </p>
          )}
        </section>

        {/* ================= PARTNERS (OPTIONAL) ================= */}
        {/* 
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-foreground">
              Available Staff
            </h2>
            <Link
              href="/services/partners"
              className="text-primary underline-offset-4 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {partners.map((p: any) => (
              <PartnerCard key={p.id} partner={p} />
            ))}
          </div>
        </section>
        */}
      </div>
    </div>
  );
}
