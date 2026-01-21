"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import api from "@/lib/api";

import KycHeader from "@/components/user/apply-for-partner/kyc/KycHeader";
import DocumentUploadSection from "@/components/user/apply-for-partner/kyc/DocumentUploadSection";
import IdentityDetailsSection from "@/components/user/apply-for-partner/kyc/IdentityDetailsSection";
import BankDetailsSection from "@/components/user/apply-for-partner/kyc/BankDetailsSection";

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

      router.push(
        `/user/apply-for-partner/preview-details/${profileId}`
      );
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
        <KycHeader />

        <DocumentUploadSection
          previews={previews}
          onPreview={handlePreview}
        />

        <IdentityDetailsSection />

        <BankDetailsSection />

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
