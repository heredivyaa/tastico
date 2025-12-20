"use client";

import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

import { useServicesOverview } from "@/hooks/services/useServicesOverview";

export default function ServicesOverviewPage() {
  const { data, isLoading, isError } = useServicesOverview();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary px-6 py-10">
        <div className="max-w-7xl mx-auto space-y-6">
          <Skeleton className="h-8 w-96 bg-primary/30" />
          <Skeleton className="h-4 w-2/3 bg-primary/30" />
          <div className="grid md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton
                key={i}
                className="h-48 rounded-xl bg-primary/30"
              />
            ))}
          </div>
        </div>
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
    <div className="min-h-screen bg-primary py-16">

      {/* ================= CONTAINER ================= */}
      <div className="max-w-7xl mx-auto px-6 space-y-24">

        {/* ================= HERO ================= */}
        <section className="text-center space-y-6 text-primary-foreground">
          <h1 className="text-4xl md:text-5xl font-bold">
            Professional Services for Every Occasion
          </h1>

          <p className="max-w-2xl mx-auto opacity-90">
            Hire verified chefs, cooks, bartenders, waiters and cleaners.
            Premium hospitality delivered to your home.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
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

        {/* ================= PARTNERS ================= */}
        <section className="space-y-6">
          <div className="flex justify-between items-center text-white">
            <h2 className="text-2xl font-bold">
              Available Staff
            </h2>
            <Link href="/services/partners" className="underline">
              View All
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {partners.map((p) => (
              <Link key={p.id} href={`/services/partners/${p.id}`}>
                <Card className="hover:shadow-xl transition hover:-translate-y-1">
                  <CardContent className="p-6 text-center space-y-3">
                    <Image
                      src={p.user?.userImage?.url || "/placeholder.png"}
                      alt={p.user?.name}
                      width={80}
                      height={80}
                      className="rounded-full mx-auto object-cover"
                    />

                    <h3 className="font-semibold">
                      {p.user?.name}
                    </h3>

                    <Badge variant="secondary">
                      {p.yearsOfExperience || 0} yrs experience
                    </Badge>
                  </CardContent>
                </Card>
              </Link>
            ))}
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

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {menus.map((m) => (
              <Link key={m.id} href={`/services/menus/${m.id}`}>
                <Card className="hover:shadow-xl transition hover:-translate-y-1">
                  <CardContent className="p-4 space-y-3">
                    <Image
                      src={m.image?.url || "/placeholder.png"}
                      alt={m.name}
                      width={300}
                      height={200}
                      className="rounded-lg h-32 w-full object-cover"
                    />

                    <h3 className="font-semibold">{m.name}</h3>

                    <p className="font-bold text-primary">
                      ₹{m.price}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {m.category?.name} • {m.cuisine?.name}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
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

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {events.map((e) => (
              <Link key={e.id} href={`/services/events/${e.id}`}>
                <Card className="hover:shadow-xl transition hover:-translate-y-1">
                  <CardContent className="p-4 space-y-3">
                    <Image
                      src={e.image?.url || "/placeholder.png"}
                      alt={e.name}
                      width={300}
                      height={200}
                      className="rounded-lg h-32 w-full object-cover"
                    />

                    <h3 className="font-semibold">{e.name}</h3>

                    <p className="font-bold text-primary">
                      ₹{e.price}
                    </p>

                    {e.description && (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {e.description}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
