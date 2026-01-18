"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useServicesOverview } from "@/hooks/services/useServicesOverview";
import { Spinner } from "@/components/ui/spinner";
import PartnerCard from "@/components/services/PartnerCard";
import MenuCard from "@/components/services/MenuCard";
import EventCard from "@/components/services/EventCard";

export default function ServicesOverviewPage() {
  const { data, isLoading, isError } = useServicesOverview();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <Spinner size={60} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-white">Failed to load data</p>
      </div>
    );
  }

  const partners = data?.partners ?? [];
  const menus = data?.menus ?? [];
  const events = data?.events ?? [];

  return (
    <div className="min-h-screen bg-primary py-4">

      {/* ================= CONTAINER ================= */}
      <div className="max-w-7xl mx-auto px-6 space-y-8">

        {/* ================= HERO ================= */}
        <section className="text-center space-y-4 text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold">
            Professional Services for Every Occasion
          </h1>

          <p className="max-w-2xl mx-auto opacity-90">
            Hire verified chefs, cooks, bartenders, waiters and cleaners.
            Premium hospitality delivered to your home.
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {/* 🔥 MAIN CTA */}
            <Button variant="primary" size="lg" asChild>
              <Link href="/services/menus">
                Browse Menus
              </Link>
            </Button>


            <Button variant="primary" size="lg" asChild>
              <Link href="/services/events">
                Browse Events
              </Link>
            </Button>


            <Button variant="primary" size="lg" asChild>
              <Link href="/user/booking/create">
                Create Booking
              </Link>
            </Button>
          </div>

        </section>

        
                {/* ================= EVENTS ================= */}
        <section className="space-y-6">
          <div className="flex justify-between items-center text-white">
            <h2 className="text-2xl font-bold">
              Events
            </h2>
            <Link href="/services/events" className="underline">
              View All
            </Link>
          </div>
          { /* Grid Card Event */}
          <div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>

            {!events.length && (
              <p className="text-center text-primary-foreground/70">
                No events available at the moment
              </p>
            )}
          </div>
        </section>

        {/* ================= MENUS ================= */}
        <section className="space-y-6">
          <div className="flex justify-between items-center text-white">
            <h2 className="text-2xl font-bold">
              Popular Menus
            </h2>
            <Link href="/services/menus" className="underline">
              View All
            </Link>
          </div>

          

          {/* MENU GRID  */}
          <div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {menus.map((menu: any) => (
              <MenuCard key={menu.id} menu={menu} />
            ))}
          </div>

          {!menus.length && (
            <p className="text-center text-gray-500">
              No menus found
            </p>
          )}
          </div>
        </section>
      </div>
    </div>
  );
}



{/* ================= PARTNERS ================= */}
        
        // <section className="space-y-6">
        //   <div className="flex justify-between items-center text-white">
        //     <h2 className="text-2xl font-bold">
        //       Available Staff
        //     </h2>
        //     <Link href="/services/partners" className="underline">
        //       View All
        //     </Link>
        //   </div>

        //   {/* ================= GRID ================= */}
        //   <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        //     {partners.map((p: any) => (
        //       <PartnerCard key={p.id} partner={p} />
        //     ))}
        //   </div>
        // </section>