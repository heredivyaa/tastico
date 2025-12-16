"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";

export default function KycPage() {
  const router = useRouter();
  const { profileId } = useParams<{ profileId: string }>();

  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!profileId) {
      alert("Profile ID missing");
      return;
    }

    setLoading(true);

    try { 
      const form = e.currentTarget;
      const fd = new FormData(form);

      // (optional) append profileId if backend expects it
      fd.append("profileId", profileId);

      await api.post("/users/profile/kyc/upload", fd);

      router.push(`/user/apply-for-partner/preview-details/${profileId}`);
    } catch (error) {
      alert("KYC upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="max-w-2xl mx-auto p-6 space-y-6 bg-white"
    >
      <h1 className="text-xl font-bold">KYC Verification</h1>

      {/* ================= DOCUMENT UPLOADS ================= */}
      <div className="space-y-3">
        <h2 className="font-medium">Documents</h2>

        <div>
          <label className="text-sm block mb-1">
            Aadhaar Front
          </label>
          <input
            type="file"
            name="aadhaarFront"
            accept="image/*"
            required
            className="block w-full text-sm"
          />
        </div>

        <div>
          <label className="text-sm block mb-1">
            Aadhaar Back
          </label>
          <input
            type="file"
            name="aadhaarBack"
            accept="image/*"
            required
            className="block w-full text-sm"
          />
        </div>

        <div>
          <label className="text-sm block mb-1">
            Certificate (if any)
          </label>
          <input
            type="file"
            name="certificate"
            accept="image/*,application/pdf"
            className="block w-full text-sm"
          />
        </div>
      </div>

      {/* ================= PERSONAL DETAILS ================= */}
      <div className="space-y-3">
        <h2 className="font-medium">Identity Details</h2>

        <input
          name="aadhaarNumber"
          placeholder="Aadhaar Number"
          className="border p-2 w-full rounded"
          maxLength={12}
        />

        <input
          name="panNumber"
          placeholder="PAN Number"
          className="border p-2 w-full rounded uppercase"
        />
      </div>

      {/* ================= BANK DETAILS ================= */}
      <div className="space-y-3">
        <h2 className="font-medium">Payment Details</h2>

        <input
          name="bankAccountNumber"
          placeholder="Bank Account Number"
          className="border p-2 w-full rounded"
        />

        <input
          name="ifscCode"
          placeholder="IFSC Code"
          className="border p-2 w-full rounded uppercase"
        />

        <input
          name="upiId"
          placeholder="UPI ID (optional)"
          className="border p-2 w-full rounded"
        />
      </div>

      {/* ================= ACTION ================= */}
      <Button
        type="submit"
        disabled={loading}
        className="w-full"
      >
        {loading ? "Uploading..." : "Upload & Continue"}
      </Button>
    </form>
  );
}
