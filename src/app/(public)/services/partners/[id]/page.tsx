"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import axios from "axios";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import GoToBackButton from "@/components/shared/GoToBackButton";

export default function PartnerProfilePage() {
  const { id } = useParams<{ id: string }>();

  const [partner, setPartner] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function loadPartner() {
      try {
        const res = await axios.get(`/api/services/partner/${id}`);
        setPartner(res.data);
      } catch {
        setPartner(null);
      } finally {
        setLoading(false);
      }
    }

    loadPartner();
  }, [id]);

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size={60} />
      </div>
    );
  }

  /* ================= NOT FOUND ================= */
  if (!partner) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-lg">
          Partner not found
        </p>
      </div>
    );
  }

  /* ================= CALCULATE RATING ================= */
  const calculateRating = () => {
    if (!partner?.ratings?.length) return 0;
    const total = partner.ratings.reduce((sum: number, r: any) => sum + r.rating, 0);
    return (total / partner.ratings.length).toFixed(1);
  };

  const bookingCount = partner?.assignedPartners?.length || 0;

  return (
    <section className="bg-background py-6">
      <div className="max-w-4xl mx-auto space-y-4 px-4 bg-muted border border-border p-5 rounded-xl">
        <GoToBackButton />

        {/* ================= HERO CARD ================= */}
        <div className="bg-card border border-border rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-xl relative overflow-hidden">
          {/* Status Badge */}
          <div className="absolute top-4 right-4 animate-pulse">
            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full border border-green-200">
              ● Verified Partner
            </span>
          </div>

          <div className="relative group">
            <Image
              src={partner.user?.userImage?.url || "/placeholder.png"}
              alt={partner.user?.name}
              width={180}
              height={180}
              unoptimized
              className="rounded-full border-4 border-primary/20 object-cover shadow-2xl transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <h1 className="text-4xl font-extrabold text-foreground tracking-tight">
                {partner.user?.name}
              </h1>
              <p className="text-primary font-medium mt-1">
                Expert In: {partner.expertise || "Professional Service Provider"}
              </p>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Stat label="Experience" value={`${partner.yearsOfExperience || 0}+ yrs`} />
              <Stat 
                label="Rating" 
                value={calculateRating() === "0.0" ? "New" : `${calculateRating()} ⭐`} 
              />
              <Stat label="Bookings Done" value={`${bookingCount}`} />
            </div>
            
            <div className="pt-2">
              <Button onClick={() => window.location.href = `/user/booking/create/details`} className="px-8 h-12 text-lg rounded-xl shadow-lg hover:shadow-primary/25">
                Book Professional
              </Button>
            </div>
          </div>
        </div>

        {/* ================= GALLERY (if any) ================= */}
        <div className="grid md:grid-cols-2 gap-6">
          <Section title="About & Services">
             <div className="space-y-4">
                {partner.serviceCategories?.length > 0 && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Service Categories</p>
                    <div className="flex flex-wrap gap-2">
                      {partner.serviceCategories.map((s: string) => (
                        <Chip key={s}>{s}</Chip>
                      ))}
                    </div>
                  </div>
                )}
                
                {partner.skills?.length > 0 && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Specialized Skills</p>
                    <ul className="space-y-2">
                      {partner.skills.map((s: any, i: number) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span className="font-medium text-foreground">{s.category}:</span>
                          {s.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
             </div>
          </Section>

          <Section title="Coverage Areas">
            {partner.addresses?.length > 0 ? (
              <div className="grid grid-cols-1 gap-2">
                {partner.addresses.map((a: any, i: number) => (
                  <div
                    key={i}
                    className="bg-muted/50 border border-border rounded-xl p-3 flex items-center gap-3"
                  >
                     <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                     </div>
                     <div>
                       <p className="font-semibold text-sm">{a.city.name}</p>
                       <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">{a.city.state}</p>
                     </div>
                  </div>
                ))}
              </div>
            ) : (
                <p className="text-sm text-muted-foreground">Contact for service coverage</p>
            )}
          </Section>
        </div>

        {/* ================= SPECIALIZED MENU ================= */}
        {partner.user?.authoredMenuItems?.length > 0 && (
          <Section title={`Specialized Menu (${partner.user.authoredMenuItems.length})`}>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {partner.user.authoredMenuItems.map((item: any) => (
                <div key={item.id} className="group relative">
                  <div className="aspect-square relative overflow-hidden rounded-2xl border border-border bg-muted">
                    <Image
                      src={item.image?.url || "/menu.png"}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                      unoptimized
                    />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-center text-foreground line-clamp-2">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </Section>
        )}
      </div>
    </section>
  );
}

/* ================= UI HELPERS ================= */

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-card border border-border rounded-3xl p-6 shadow-sm h-full">
      <h2 className="text-xl font-bold mb-4 text-foreground border-b border-border pb-2">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="
      bg-primary/10 text-primary
      px-4 py-1.5
      rounded-full text-xs font-semibold border border-primary/20
    ">
      {children}
    </span>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-muted border border-border px-5 py-3 rounded-2xl text-center min-w-[100px] hover:bg-muted/80 transition-colors">
      <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest mb-1">{label}</p>
      <p className="text-xl font-black text-foreground">{value}</p>
    </div>
  );
}
