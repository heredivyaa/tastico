"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import axios from "axios";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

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

  if (loading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <Spinner size={60} />
      </div>
    );
  }

  if (!partner) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Partner not found
        </p>
      </div>
    );
  }

  return (
    <section className="bg-primary py-4">
      <div className="max-w-5xl mx-auto p-2 space-y-4 bg-gray-100 rounded-md py-2">

        {/* ================= HERO ================= */}
        <div className="bg-card border border-white/20 rounded-3xl p-4 flex flex-col md:flex-row items-center gap-4 shadow-xl">
          <Image
            src={partner.user?.userImage?.url || "/placeholder.png"}
            alt={partner.user?.name}
            width={160}
            height={160}
            unoptimized
            className="rounded-full border-4 border-primary object-cover"
          />

          <div className="flex-1 text-center md:text-left space-y-2">
            <h1 className="text-3xl font-bold">
              {partner.user?.name}
            </h1>

            <p className="text-muted-foreground">
              {partner.expertise || "Professional Service Provider"}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
              <Stat label="Experience" value={`${partner.yearsOfExperience}+ yrs`} />
              <Stat label="Rating" value="New ⭐" />
            </div>
          </div>

          <Button size="lg" className="mt-2 md:mt-0">
            Add to Card
          </Button>
        </div>

        {/* ================= SERVICES ================= */}
        {partner.serviceCategories?.length > 0 && (
          <Section title="Services Offered">
            <div className="flex flex-wrap gap-2">
              {partner.serviceCategories.map((s: string) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </Section>
        )}

        {/* ================= SKILLS ================= */}
        {partner.skills?.length > 0 && (
          <Section title="Skills">
            <div className="flex flex-wrap gap-2">
              {partner.skills.map((s: any, i: number) => (
                <Chip key={i}>
                  {s.category}
                  {s.detail ? ` • ${s.detail}` : ""}
                </Chip>
              ))}
            </div>
          </Section>
        )}

        {/* ================= CITIES ================= */}
        {partner.addresses?.length > 0 && (
          <Section title="Cities Served">
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {partner.addresses.map((a: any, i: number) => (
                <div
                  key={i}
                  className="bg-muted rounded-xl p-4 text-center text-sm"
                >
                  <p className="font-medium">{a.city.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {a.city.state}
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

/* ================= SMALL UI HELPERS ================= */

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-card border border-white/20 rounded-2xl p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 text-primary">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs font-medium">
      {children}
    </span>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-muted px-4 py-2 rounded-xl text-center">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}
