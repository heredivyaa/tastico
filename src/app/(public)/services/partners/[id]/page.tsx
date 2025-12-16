"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import axios from "axios";

export default function PartnerProfilePage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [partner, setPartner] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function loadPartner() {
      try {
        const res = await axios.get(
          `/api/services/partner/${id}`
        );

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

  if (loading) return <p className="p-6">Loading...</p>;
  if (!partner) return <p className="p-6">Partner not found</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 bg-amber-50 py-10">

      {/* ---------------- BASIC INFO ---------------- */}
      <div className="flex items-center gap-4">
        <Image
          src={partner.user?.userImage?.url || "/placeholder.png"}
          alt={partner.user?.name || "Partner"}
          width={140}
          height={140}
          unoptimized
          className="rounded-full object-cover p-1 border border-2 "
        />

        <div>
          <h1 className="text-2xl font-bold">
            {partner.user?.name}
          </h1>
          <p className="text-gray-600">
            {partner.yearsOfExperience ?? 0} years experience
          </p>
        </div>
      </div>

      {/* ---------------- SERVICES ---------------- */}
      {partner.serviceCategories?.length > 0 && (
        <section>
          <h2 className="font-semibold mb-2">Services</h2>
          <p>{partner.serviceCategories.join(", ")}</p>
        </section>
      )}

      {/* ---------------- SKILLS ---------------- */}
      {partner.skills?.length > 0 && (
        <section>
          <h2 className="font-semibold mb-2">Skills</h2>
          <ul className="list-disc ml-5">
            {partner.skills.map((s: any, i: number) => (
              <li key={i}>
                {s.category}
                {s.detail ? ` - ${s.detail}` : ""}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------------- CITIES ---------------- */}
      {partner.addresses?.length > 0 && (
        <section>
          <h2 className="font-semibold mb-2">Cities Served</h2>
          <ul className="list-disc ml-5">
            {partner.addresses.map((a: any, i: number) => (
              <li key={i}>{a.city.name}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
