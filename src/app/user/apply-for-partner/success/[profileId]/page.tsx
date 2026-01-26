"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";

export default function PartnerApplySuccessPage() {
  const { profileId } = useParams<{ profileId: string }>();
  const router = useRouter();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPreview() {
      try {
        const res = await api.get("/users/apply-for-partner/preview");
        setData(res.data.profile);
      } catch {
        alert("Unable to load partner details");
      } finally {
        setLoading(false);
      }
    }

    loadPreview();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Loading…
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        No data found
      </div>
    );
  }

  const payment = data.partnerRegistration?.payment;
  const address = data.addresses?.[0];
  const documents = data.documents;

  return (
    <div className="min-h-screen flex items-center justify-center px-3 py-4 bg-background">
      <div className="max-w-3xl w-full bg-gray-200 p-2 rounded-2xl space-y-2">

        {/* ✅ SUCCESS HEADER */}
        <div className="bg-card border border-border rounded-2xl p-6 text-center space-y-2 shadow-sm">
          <h1 className="text-2xl font-bold text-primary">
            🎉 Application Submitted Successfully
          </h1>
          <p className="text-muted-foreground">
            Your partner registration payment was successful.
          </p>
        </div>

        {/* 👤 PROFILE INFO */}
        <Section title="Profile Information">
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <Info label="Profile ID" value={data.id} />
            <Info label="User ID" value={data.userId} />
            <Info label="Experience" value={`${data.yearsOfExperience} years`} />
            <Info label="Expertise" value={data.expertise} />
            <Info
              label="Service Categories"
              value={data.serviceCategories.join(", ")}
            />
            <Info
              label="Approval Status"
              value={data.isPartnerApproved ? "Approved" : "Pending"}
            />
          </div>
        </Section>

        {/* 📍 ADDRESS */}
        {address && (
          <Section title="Address">
            <p className="text-sm">
              {address.line1}, {address.city?.name},{" "}
              {address.city?.district}, {address.city?.state}
            </p>
            <p className="text-sm text-muted-foreground">
              Pincode: {address.pinCode}
            </p>
          </Section>
        )}

        {/* 🛠 SKILLS */}
        <Section title="Skills">
          <ul className="list-disc ml-5 text-sm space-y-1">
            {data.skills.map((skill: any) => (
              <li key={skill.id}>
                {skill.category} – {skill.detail}
              </li>
            ))}
          </ul>
        </Section>

        {/* 📄 DOCUMENTS */}
        <Section title="Documents">
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            <DocLink href={documents.aadhaarFront?.url} label="Aadhaar Front" />
            <DocLink href={documents.aadhaarBack?.url} label="Aadhaar Back" />
            <DocLink
              href={documents.certificationImage?.url}
              label="Certification"
            />
          </div>

          <div className="text-xs space-y-1 mt-3 text-muted-foreground">
            <p><strong>Aadhaar:</strong> {documents.aadhaarNumber}</p>
            <p><strong>PAN:</strong> {documents.panNumber}</p>
            <p><strong>Bank:</strong> {documents.bankAccountNumber}</p>
            <p><strong>IFSC:</strong> {documents.ifscCode}</p>
            <p><strong>UPI:</strong> {documents.upiId}</p>
          </div>
        </Section>

        {/* 🧾 PAYMENT */}
        {payment && (
          <Section title="Payment Receipt" muted>
            <Row label="Status" value={payment.status} highlight />
            <Row label="Amount Paid" value={`₹${payment.amount}`} />
            <p className="text-xs break-all text-muted-foreground">
              Order ID: {payment.razorpayOrderId}
            </p>
            <p className="text-xs break-all text-muted-foreground">
              Payment ID: {payment.razorpayPaymentId}
            </p>
          </Section>
        )}

        {/* ⏳ NEXT STEPS */}
        <Section title="What happens next?">
          <ul className="list-disc ml-5 text-sm text-muted-foreground space-y-1">
            <li>Your profile is under admin verification</li>
            <li>KYC documents will be reviewed</li>
            <li>You’ll be notified once approved</li>
          </ul>

          <div className="text-sm mt-3">
            <p className="font-semibold">Contact</p>
            <p>📞 Customer Support: +91-XXXXXXXXXX</p>
            <p>📞 Expert Support: +91-XXXXXXXXXX</p>
            <p>✉ hello.tastico@gmail.com</p>
          </div>
        </Section>

        {/* ACTION */}
        <Button onClick={() => router.push("/user/dashboard")} className="w-full">
          Go to Dashboard
        </Button>
      </div>
    </div>
  );
}

/* ---------------- SMALL UI HELPERS ---------------- */

function Section({
  title,
  children,
  muted,
}: {
  title: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <section
      className={`border border-border rounded-2xl p-5 space-y-3 ${
        muted ? "bg-muted" : "bg-card"
      }`}
    >
      <h2 className="font-semibold text-lg text-foreground">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <p>
      <strong>{label}:</strong>{" "}
      <span className="text-muted-foreground">{value}</span>
    </p>
  );
}

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between text-sm">
      <span>{label}</span>
      <span className={highlight ? "text-primary font-medium" : ""}>
        {value}
      </span>
    </div>
  );
}

function DocLink({ href, label }: { href?: string; label: string }) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      className="text-primary underline text-sm"
    >
      {label}
    </a>
  );
}
