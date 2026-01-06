"use client";

import Image from "next/image";
import Link from "next/link";

import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

import { useUserProfile } from "@/hooks/user/useUserProfile";

export default function UserProfilePage() {
  const { data: user, isLoading, isError } = useUserProfile();

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <Spinner size={48} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError || !user) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground text-lg">
          Failed to load profile.
        </p>
      </div>
    );
  }

  const address = user.customerProfile?.address;

  return (
    <section className="min-h-screen bg-primary py-2">
      <div className="max-w-3xl mx-auto px-2 space-y-2">

        {/* ================= HEADING ================= */}
        <h1 className="text-4xl font-extrabold text-center text-primary-foreground">
          My Profile
        </h1>

        {/* ================= CARD ================= */}
        <div className="bg-card text-card-foreground rounded-2xl py-2  px-8 shadow-xl border border-white/10 space-y-4">

          {/* PROFILE IMAGE */}
          <div className="flex justify-center">
            {user.userImage?.url ? (
              <Image
                src={user.userImage.url}
                alt="Profile"
                width={140}
                height={140}
                className="rounded-full object-cover border-4 border-primary shadow-md"
              />
            ) : (
              <div className="w-36 h-36 rounded-full bg-primary text-primary-foreground text-4xl font-bold flex items-center justify-center shadow">
                {user.name?.[0]}
              </div>
            )}
          </div>

          {/* USER DETAILS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">

            <Info label="Name" value={user.name} />
            <Info label="Email" value={user.email} />
            <Info label="Phone" value={user.phone} />
            <Info label="Address Line 1" value={address?.line1 || "Not provided"} />
            <Info label="Address Line 2" value={address?.line2 || "Not provided"} />
            <Info label="Pincode" value={address?.pinCode || "-"} />

          </div>

          {/* ACTION */}
          <Link href="/user/dashboard/profile/update" className="block">
            <Button size="lg" className="w-full">
              Update Profile
            </Button>
          </Link>

        </div>
      </div>
    </section>
  );
}

/* ================= SMALL HELPER ================= */

function Info({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <div className="space-y-1">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="font-semibold">
        {value !== undefined && value !== null ? value : "-"}
      </p>
    </div>
  );
}
