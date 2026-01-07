"use client";

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { usePartnerPreview } from "@/hooks/user/apply-for-partner/usePartnerPreview";

export default function PreviewPage() {
  const router = useRouter();
  const { profileId } = useParams<{ profileId: string }>();

  const {
    data: profile,
    isLoading,
    isError,
  } = usePartnerPreview();

  if (isLoading) {
    return <div className="p-6 text-center">Loading preview…</div>;
  }

  if (isError || !profile) {
    return <div className="p-6 text-center">No data found</div>;
  }

  const address = profile.addresses?.[0];
  const docs = profile.documents;

  const maskAadhaar = (num?: string) =>
    num ? `XXXX-XXXX-${num.slice(-4)}` : "—";

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="p-1 bg-gray-100 rounded-2xl">
        <div className="max-w-3xl mx-auto space-y-2">

          {/* HEADER */}
          <div className="bg-white rounded-2xl shadow-sm p-6 text-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Preview Your Details
            </h1>
            <p className="text-sm text-gray-500">
              Please review your information before proceeding
            </p>

            <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">
              Approval Pending
            </span>
            {profile.partnerRegistration.paymentId === null}<span className="inline-block mt-3 px-3 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">
              Registation Payment Pending
            </span>
          </div>

          {/* BASIC DETAILS */}
          <section className="bg-white rounded-2xl shadow-sm p-6 space-y-2">
            <h2 className="font-semibold text-gray-800">
              Basic Details
            </h2>

            <p>
              <b>Experience:</b> {profile.yearsOfExperience ?? "—"} years
            </p>
            <p>
              <b>Expertise:</b> {profile.expertise ?? "—"}
            </p>
            <p>
              <b>Categories:</b>{" "}
              {profile.serviceCategories?.length
                ? profile.serviceCategories.join(", ")
                : "—"}
            </p>
          </section>

          {/* ADDRESS */}
          <section className="bg-white rounded-2xl shadow-sm p-6 space-y-2">
            <h2 className="font-semibold text-gray-800">
              Address
            </h2>

            {address ? (
              <>
                <p>{address.line1}</p>
                <p className="text-sm text-gray-600">
                  {address.city?.name}, {address.city?.state} –{" "}
                  {address.pinCode}
                </p>
              </>
            ) : (
              <p>—</p>
            )}
          </section>

          {/* SKILLS */}
          <section className="bg-white rounded-2xl shadow-sm p-6 space-y-2">
            <h2 className="font-semibold text-gray-800">
              Skills
            </h2>

            {profile.skills?.length ? (
              <ul className="list-disc ml-5 text-sm">
                {profile.skills.map((s: any) => (
                  <li key={s.id}>
                    <b>{s.category}</b> – {s.detail}
                  </li>
                ))}
              </ul>
            ) : (
              <p>—</p>
            )}
          </section>

          {/* KYC DETAILS */}
          <section className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
            <h2 className="font-semibold text-gray-800">
              KYC Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <p><b>Aadhaar:</b> {maskAadhaar(docs?.aadhaarNumber)}</p>
              <p><b>PAN:</b> {docs?.panNumber ?? "—"}</p>
              <p><b>Bank:</b> {docs?.bankAccountNumber ?? "—"}</p>
              <p><b>IFSC:</b> {docs?.ifscCode ?? "—"}</p>
              <p><b>UPI:</b> {docs?.upiId ?? "—"}</p>
            </div>

            {/* DOCUMENT IMAGES */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {docs?.aadhaarFront?.url && (
                <div>
                  <p className="text-xs mb-1">Aadhaar Front</p>
                  <img
                    src={docs.aadhaarFront.url}
                    alt="Aadhaar Front"
                    className="w-full h-32 object-cover rounded-xl border"
                  />
                </div>
              )}

              {docs?.aadhaarBack?.url && (
                <div>
                  <p className="text-xs mb-1">Aadhaar Back</p>
                  <img
                    src={docs.aadhaarBack.url}
                    alt="Aadhaar Back"
                    className="w-full h-32 object-cover rounded-xl border"
                  />
                </div>
              )}

              {docs?.certificationImage?.url && (
                <div>
                  <p className="text-xs mb-1">Certificate</p>
                  <img
                    src={docs.certificationImage.url}
                    alt="Certificate"
                    className="w-full h-32 object-cover rounded-xl border"
                  />
                </div>
              )}
            </div>
          </section>

          {/* ACTION */}
          <div className="flex justify-end">
            <Button
              onClick={() =>
                router.push(`/user/apply-for-partner/payment/${profileId}`)
              }
              className="px-8 h-11 rounded-xl"
            >
              Proceed to Payment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
