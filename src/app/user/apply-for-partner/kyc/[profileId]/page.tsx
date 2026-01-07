"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";

export default function KycPage() {
  const router = useRouter();
  const { profileId } = useParams<{ profileId: string }>();

  const [loading, setLoading] = useState(false);

  const [previews, setPreviews] = useState<{
    aadhaarFront?: string;
    aadhaarBack?: string;
    certificate?: string;
  }>({});

  const handlePreview = (
    e: React.ChangeEvent<HTMLInputElement>,
    key: "aadhaarFront" | "aadhaarBack" | "certificate"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreviews((prev) => ({ ...prev, [key]: url }));
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!profileId) {
      alert("Profile ID missing");
      return;
    }

    setLoading(true);

    try {
      const fd = new FormData(e.currentTarget);
      fd.append("profileId", profileId);

      await api.post("/users/profile/kyc/upload", fd);

      router.push(`/user/apply-for-partner/preview-details/${profileId}`);
    } catch {
      alert("KYC upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-4 px-4">
      <form
        onSubmit={submit}
        className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm p-6 space-y-8"
      >
        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            KYC Verification
          </h1>
          <p className="text-sm text-gray-500">
            Upload your documents to verify your identity
          </p>
        </div>

        {/* DOCUMENT UPLOAD */}
        <section className="space-y-4">
          <h2 className="font-semibold text-gray-800">
            Identity Documents
          </h2>

          {[
            { label: "Aadhaar Front", name: "aadhaarFront", required: true },
            { label: "Aadhaar Back", name: "aadhaarBack", required: true },
            { label: "Certificate (optional)", name: "certificate", required: false },
          ].map((doc) => (
            <div key={doc.name} className="space-y-2">
              <label className="text-sm font-medium">
                {doc.label}
              </label>

              <input
                type="file"
                name={doc.name}
                accept="image/*,application/pdf"
                required={doc.required}
                onChange={(e) =>
                  handlePreview(e, doc.name as any)
                }
                className="block w-full text-sm"
              />

              {previews[doc.name as keyof typeof previews] && (
                <div className="mt-2 border rounded-xl p-2 w-40">
                  <img
                    src={previews[doc.name as keyof typeof previews]}
                    alt="preview"
                    className="w-full h-28 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>
          ))}
        </section>

        {/* ID DETAILS */}
        <section className="space-y-4">
          <h2 className="font-semibold text-gray-800">
            Identity Details
          </h2>

          <input
            name="aadhaarNumber"
            placeholder="Aadhaar Number"
            maxLength={12}
            className="border rounded-md p-2 w-full"
          />

          <input
            name="panNumber"
            placeholder="PAN Number"
            className="border rounded-md p-2 w-full uppercase"
          />
        </section>

        {/* BANK DETAILS */}
        <section className="space-y-4">
          <h2 className="font-semibold text-gray-800">
            Payment Details
          </h2>

          <input
            name="bankAccountNumber"
            placeholder="Bank Account Number"
            className="border rounded-md p-2 w-full"
          />

          <input
            name="ifscCode"
            placeholder="IFSC Code"
            className="border rounded-md p-2 w-full uppercase"
          />

          <input
            name="upiId"
            placeholder="UPI ID (optional)"
            className="border rounded-md p-2 w-full"
          />
        </section>

        {/* ACTION */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 rounded-xl"
        >
          {loading ? "Uploading..." : "Upload & Continue"}
        </Button>
      </form>
    </div>
  );
}
