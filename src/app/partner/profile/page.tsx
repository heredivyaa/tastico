"use client";

import { Button } from "@/components/ui/button";
import { usePartnerProfile } from "@/hooks/partner/profile/usePartnerProfile";
import Image from "next/image";
import Link from "next/link";

export default function ProfilePage() {
  const { data, isLoading, isError } = usePartnerProfile();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        Loading profile...
      </div>
    );
  }

  if (isError || !data?.profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-destructive">
        Failed to load profile
      </div>
    );
  }

  const profile = data.profile;

  return (
    <div className="min-h-screen  text-foreground px-2 py-10">
      <div className="max-w-6xl mx-auto space-y-2 card">

        {/* ================= HEADER ================= */}
        <section className="bg-card  border border-border rounded-xl p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

            {/* LEFT: PROFILE INFO */}
            <div className="flex items-center flex-col justify-center   gap-6">
              <div className="relative w-24 h-24 rounded-full overflow-hidden border border-border">
                <Image
                  src={profile.user.userImage?.url || "/avatar.png"}
                  alt="Profile"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-1">
                <h1 className="text-2xl font-bold ">Partner Id: <span className="text-orange-500">{profile.id.slice(0, 8).toUpperCase()}</span></h1>
                <h1 className="text-2xl font-bold">{profile.user.name}</h1>
                <p className="text-muted-foreground">{profile.user.email}</p>
                <p className="text-muted-foreground">Ph: {profile.user.phone}</p>

                <span
                  className={`inline-flex items-center mt-2 px-3 py-1 text-sm rounded-full font-medium ${profile.isPartnerApproved
                      ? "bg-primary/10 text-primary"
                      : "bg-accent text-accent-foreground"
                    }`}
                >
                  {profile.isPartnerApproved
                    ? "Approved Partner"
                    : "Pending Approval"}
                </span>
              </div>
            </div>

            {/* RIGHT: ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
              <Link href="/partner/profile/update/personal">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  Update Personal Info
                </Button>
              </Link>

              <Link href="/partner/profile/update/professional">
                <Button
                  className="w-full sm:w-auto"
                >
                  Update Professional Info
                </Button>
              </Link>
            </div>

          </div>
        </section>


        {/* ================= PROFESSIONAL INFO ================= */}
        <Section title="Professional Info">
          <Info label="Experience" value={`${profile.yearsOfExperience} years`} />
          <Info label="Expertise" value={profile.expertise} />
          <Info
            label="Service Categories"
            value={profile.serviceCategories.join(", ")}
          />
          <Info
            label="Preferred Locations"
            value={profile.preferredLocations.join(", ")}
          />
        </Section>

        {/* ================= SKILLS ================= */}
        <Section title="Skills">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {profile.skills.map((skill: any) => (
              <div
                key={skill.id}
                className="bg-secondary border border-border rounded-lg p-4"
              >
                <p className="font-semibold text-primary">
                  {skill.category}
                </p>
                <p className="text-sm text-muted-foreground">
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* ================= ADDRESSES ================= */}
        <Section title="Addresses">
          <div className="space-y-4">
            {profile.addresses.map((addr: any) => (
              <div
                key={addr.id}
                className="bg-secondary border border-border rounded-lg p-5 space-y-2"
              >
                <p className="font-semibold capitalize text-primary">
                  {addr.type}
                </p>

                <p>{addr.line1}</p>
                {addr.line2 && <p>{addr.line2}</p>}

                <p className="text-sm text-muted-foreground">
                  {addr.city.name}, {addr.city.district},{" "}
                  {addr.city.state} - {addr.pinCode}
                </p>

                {addr.city.image?.url && (
                  <div className="relative h-40 w-full rounded-lg overflow-hidden border border-border mt-3">
                    <Image
                      src={addr.city.image.url}
                      alt={addr.city.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* ================= DOCUMENTS ================= */}
        <Section title="Documents">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <Info label="Aadhaar" value={profile.documents.aadhaarNumber} />
            <Info label="PAN" value={profile.documents.panNumber} />
            <Info
              label="Bank Account"
              value={profile.documents.bankAccountNumber}
            />
            <Info label="IFSC" value={profile.documents.ifscCode} />
            <Info label="UPI" value={profile.documents.upiId} />
          </div>

          {/* ===== DOCUMENT IMAGES WITH LABELS ===== */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
            {[
              {
                label: "Aadhaar Front",
                url: profile.documents.aadhaarFront?.url,
              },
              {
                label: "Aadhaar Back",
                url: profile.documents.aadhaarBack?.url,
              },
              {
                label: "Certificate",
                url: profile.documents.certificationImage?.url,
              },
            ].map(
              (doc, i) =>
                doc.url && (
                  <div
                    key={i}
                    className="relative h-50 rounded-lg overflow-hidden border border-border bg-card"
                  >
                    <Image
                      src={doc.url}
                      alt={doc.label}
                      fill
                      className="object-cover"
                    />

                    {/* LABEL */}
                    <div className="absolute bottom-0 left-0 right-0 bg-background/70 backdrop-blur px-3 py-1">
                      <p className="text-xs font-medium text-foreground">
                        {doc.label}
                      </p>
                    </div>
                  </div>
                )
            )}
          </div>
        </Section>

        {/* ================= PAYMENT ================= */}
        {profile.partnerRegistration?.payment && (
          <Section title="Registration Payment">
            <Info
              label="Amount"
              value={`₹${profile.partnerRegistration.payment.amount}`}
            />
            <Info
              label="Status"
              value={profile.partnerRegistration.payment.status}
            />
            <Info
              label="Order ID"
              value={profile.partnerRegistration.payment.razorpayOrderId}
            />
            <Info
              label="Payment ID"
              value={profile.partnerRegistration.payment.razorpayPaymentId}
            />
          </Section>
        )}

        {/* ================= STAFF ================= */}
        <Section title="Staff Summary">
          {profile.staff.map((s: any) => (
            <div
              key={s.id}
              className="bg-secondary border border-border rounded-lg p-4"
            >
              <Info label="Rating" value={s.rating} />
              <Info label="Reviews" value={s.reviews} />
            </div>
          ))}
        </Section>

      </div>
    </div>
  );
}

/* ================= REUSABLE UI ================= */

const Section = ({ title, children }: any) => (
  <section className="bg-card border border-border rounded-xl p-6 space-y-4">
    <h2 className="text-xl font-semibold text-primary">{title}</h2>
    {children}
  </section>
);

const Info = ({ label, value }: any) => (
  <p className="text-foreground">
    <span className="text-muted-foreground">{label}:</span>{" "}
    <span className="font-medium">{value}</span>
  </p>
);
