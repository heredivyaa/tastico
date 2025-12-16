"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";

export default function PreviewPage() {
  const router = useRouter();
  const { profileId } = useParams<{ profileId: string }>();

  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // ===============================
  // LOAD PREVIEW DATA
  // ===============================
  useEffect(() => {
    async function loadPreview() {
      try {
        const res = await api.get("/users/apply-for-partner/preview");
        setProfile(res.data.profile);
      } catch {
        alert("Failed to load preview details");
      } finally {
        setLoading(false);
      }
    }

    loadPreview();
  }, []);

  if (loading) return <div className="p-6">Loading…</div>;
  if (!profile) return <div className="p-6">No data found</div>;

  const address = profile.addresses?.[0];
  const docs = profile.documents;

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6 bg-white">
      <h1 className="text-xl font-bold">Preview Your Details</h1>

      {/* BASIC DETAILS */}
      <section className="border rounded p-4 space-y-2">
        <h2 className="font-semibold">Basic Details</h2>
        <p><b>Experience:</b> {profile.yearsOfExperience ?? "—"} years</p>
        <p><b>Expertise:</b> {profile.expertise ?? "—"}</p>
        <p>
          <b>Categories:</b>{" "}
          {profile.serviceCategories?.length
            ? profile.serviceCategories.join(", ")
            : "—"}
        </p>
      </section>

      {/* ADDRESS */}
      <section className="border rounded p-4 space-y-2">
        <h2 className="font-semibold">Address</h2>
        {address ? (
          <>
            <p>{address.line1}</p>
            <p>
              {address.city?.name}, {address.city?.state} –{" "}
              {address.pinCode}
            </p>
          </>
        ) : (
          <p>—</p>
        )}
      </section>

      {/* SKILLS */}
      <section className="border rounded p-4 space-y-2">
        <h2 className="font-semibold">Skills</h2>
        {profile.skills?.length ? (
          <ul className="list-disc ml-5">
            {profile.skills.map((s: any) => (
              <li key={s.id}>
                {s.category} – {s.detail}
              </li>
            ))}
          </ul>
        ) : (
          <p>—</p>
        )}
      </section>

      {/* KYC */}
      <section className="border rounded p-4 space-y-2">
        <h2 className="font-semibold">KYC Details</h2>
        <p><b>Aadhaar:</b> {docs?.aadhaarNumber ?? "—"}</p>
        <p><b>PAN:</b> {docs?.panNumber ?? "—"}</p>
        <p><b>Bank:</b> {docs?.bankAccountNumber ?? "—"}</p>
        <p><b>IFSC:</b> {docs?.ifscCode ?? "—"}</p>
        <p><b>UPI:</b> {docs?.upiId ?? "—"}</p>
      </section>

      {/* ACTION */}
      <div className="flex justify-end">
        <Button
          onClick={() =>
            router.push(`/user/apply-for-partner/payment/${profileId}`)
          }
        >
          Proceed to Payment
        </Button>
      </div>
    </div>
  );
}
