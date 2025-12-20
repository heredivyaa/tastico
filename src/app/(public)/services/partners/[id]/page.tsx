"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import axios from "axios";
import { Spinner } from "@/components/ui/spinner";

export default function PartnerProfilePage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [partner, setPartner] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function loadPartner() {
      try {
        const res = await axios.get(`/api/services/partner/${id}`);
        setPartner(res.data);
      } catch (err) {
        console.error("Partner load error", err);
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
    <section className="bg-primary py-24">
      <div className="max-w-4xl mx-auto px-6 space-y-10">

        {/* ================= PROFILE HEADER ================= */}
        <div className="bg-card text-card-foreground rounded-2xl p-6 border border-white/20 flex flex-col sm:flex-row items-center gap-6 shadow-lg">
          <Image
            src={partner.user?.userImage?.url || "/placeholder.png"}
            alt={partner.user?.name || "Partner"}
            width={140}
            height={140}
            unoptimized
            className="rounded-full object-cover border-4 border-primary"
          />

          <div className="text-center sm:text-left">
            <h1 className="text-2xl font-bold">
              {partner.user?.name}
            </h1>
            <p className="text-muted-foreground">
              {partner.yearsOfExperience ?? 0} years experience
            </p>
          </div>
        </div>

        {/* ================= SERVICES ================= */}
        {partner.serviceCategories?.length > 0 && (
          <div className="bg-card text-card-foreground rounded-2xl p-6 border border-white/20 shadow-sm">
            <h2 className="font-semibold mb-2 text-primary">
              Services
            </h2>
            <p className="text-muted-foreground">
              {partner.serviceCategories.join(", ")}
            </p>
          </div>
        )}

        {/* ================= SKILLS ================= */}
        {partner.skills?.length > 0 && (
          <div className="bg-card text-card-foreground rounded-2xl p-6 border border-white/20 shadow-sm">
            <h2 className="font-semibold mb-3 text-primary">
              Skills
            </h2>
            <ul className="list-disc ml-5 space-y-1 text-muted-foreground">
              {partner.skills.map((s: any, i: number) => (
                <li key={i}>
                  {s.category}
                  {s.detail ? ` — ${s.detail}` : ""}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ================= CITIES ================= */}
        {partner.addresses?.length > 0 && (
          <div className="bg-card text-card-foreground rounded-2xl p-6 border border-white/20 shadow-sm">
            <h2 className="font-semibold mb-3 text-primary">
              Cities Served
            </h2>
            <ul className="list-disc ml-5 space-y-1 text-muted-foreground">
              {partner.addresses.map((a: any, i: number) => (
                <li key={i}>{a.city.name}</li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </section>
  );
}
