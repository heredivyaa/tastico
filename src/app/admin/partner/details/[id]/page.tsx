"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { adminService } from "@/services/admin.service";
import GoToBackButton from "@/components/shared/GoToBackButton";

export default function PartnerDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [partner, setPartner] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPartner() {
      try {
        const res = await adminService.getPartnerDetails(id);
        setPartner(res.data?.partner ?? res);
      } catch (err) {
        console.error("Failed to load partner", err);
      } finally {
        setLoading(false);
      }
    }

    if (id) loadPartner();
  }, [id]);

  if (loading) return <div className="p-4">Loading partner details...</div>;
  if (!partner) return <div className="p-4">Partner not found</div>;

  const {
    user,
    documents,
    addresses = [],
    skills = [],
    partnerRegistration,
  } = partner;

  const isApproved =
    partner.isPartnerApproved ||
    partnerRegistration?.isPartnerApproved;

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-8 bg-white border rounded-xl shadow">
      {/* BACK */}
      <GoToBackButton/>

      {/* ================= HEADER ================= */}
      <div className="border-b pb-4 space-y-1">
        <h1 className="text-xl sm:text-3xl font-bold">
          {user.name}
        </h1>
        <p className="text-sm text-gray-600 break-all">
          {user.email}
        </p>
        <p className="text-sm text-gray-600">
          {user.phone}
        </p>

        {isApproved && (
          <span className="inline-block mt-2 px-3 py-1 text-xs rounded bg-green-100 text-green-700 font-semibold">
            ✔ Partner Approved
          </span>
        )}
      </div>

      {/* ================= BASIC DETAILS ================= */}
      <Section title="Basic Details">
        <Grid>
          <Item label="Experience">
            {partner.yearsOfExperience} years
          </Item>
          <Item label="Expertise">
            {partner.expertise}
          </Item>
          <Item label="Categories">
            {partner.serviceCategories?.join(", ")}
          </Item>
          <Item label="Preferred Locations">
            {partner.preferredLocations?.join(", ")}
          </Item>
        </Grid>
      </Section>

      {/* ================= ADDRESS ================= */}
      <Section title="Address">
        {addresses.length > 0 ? (
          <div className="space-y-3">
            {addresses.map((a: any) => (
              <div
                key={a.id}
                className="border rounded p-3 text-sm"
              >
                <p><b>Type:</b> {a.type}</p>
                <p>{a.line1}</p>
                <p>
                  {a.city?.name}, {a.city?.state}
                </p>
                <p><b>Pincode:</b> {a.pinCode}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No address added</p>
        )}
      </Section>

      {/* ================= SKILLS ================= */}
      <Section title="Skills">
        {skills.length > 0 ? (
          <ul className="list-disc pl-5 text-sm space-y-1">
            {skills.map((s: any) => (
              <li key={s.id}>
                <b>{s.category}</b> – {s.detail}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No skills added</p>
        )}
      </Section>

      {/* ================= KYC ================= */}
      <Section title="KYC Documents">
        <Grid>
          <ImageBox label="Aadhaar Front" url={documents?.aadhaarFront?.url} />
          <ImageBox label="Aadhaar Back" url={documents?.aadhaarBack?.url} />
          <ImageBox label="Certificate" url={documents?.certificationImage?.url} />
        </Grid>

        <Grid>
          <Item label="Aadhaar Number">{documents?.aadhaarNumber}</Item>
          <Item label="PAN Number">{documents?.panNumber}</Item>
          <Item label="Bank Account">{documents?.bankAccountNumber}</Item>
          <Item label="IFSC">{documents?.ifscCode}</Item>
          <Item label="UPI ID">{documents?.upiId}</Item>
        </Grid>
      </Section>

      {/* ================= PAYMENT ================= */}
      <Section title="Payment Status">
        {partnerRegistration?.payment ? (
          <Grid>
            <Item label="Amount">
              ₹{partnerRegistration.payment.amount}
            </Item>
            <Item label="Status">
              <span className="text-green-600 font-semibold">
                {partnerRegistration.payment.status}
              </span>
            </Item>
            <Item label="Order ID">
              {partnerRegistration.payment.razorpayOrderId}
            </Item>
            <Item label="Payment ID">
              {partnerRegistration.payment.razorpayPaymentId}
            </Item>
          </Grid>
        ) : (
          <p className="text-red-600 font-semibold">
            Payment not completed
          </p>
        )}
      </Section>

      {/* ================= ACTIONS ================= */}
      <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t">
        <button
          disabled={isApproved}
          className={`w-full sm:w-auto px-6 py-2 rounded text-white transition ${
            isApproved
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
          onClick={async () => {
            if (isApproved) return;
            await adminService.approvePartner(id);
            router.push("/admin/partner/pending");
          }}
        >
          Approve Partner
        </button>

        <button
          disabled={isApproved}
          className={`w-full sm:w-auto px-6 py-2 rounded text-white transition ${
            isApproved
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700"
          }`}
          onClick={async () => {
            if (isApproved) return;
            await adminService.rejectPartner(id, "Invalid documents");
            router.push("/admin/partner/pending");
          }}
        >
          Reject Partner
        </button>

        {isApproved && (
          <span className="text-green-700 font-semibold self-center">
            ✔ Actions disabled
          </span>
        )}
      </div>
    </div>
  );
}

/* ================= UI HELPERS ================= */

const Section = ({ title, children }: any) => (
  <div className="space-y-3">
    <h2 className="text-lg sm:text-xl font-semibold">{title}</h2>
    {children}
  </div>
);

const Grid = ({ children }: any) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {children}
  </div>
);

const Item = ({ label, children }: any) => (
  <div>
    <p className="text-xs text-gray-500">{label}</p>
    <p className="font-medium text-sm">
      {children ?? "-"}
    </p>
  </div>
);

const ImageBox = ({ label, url }: any) => (
  <div>
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    {url ? (
      <img
        src={url}
        alt={label}
        className="w-full h-40 sm:h-48 object-cover rounded border"
      />
    ) : (
      <p className="text-gray-400 text-sm">Not uploaded</p>
    )}
  </div>
);
