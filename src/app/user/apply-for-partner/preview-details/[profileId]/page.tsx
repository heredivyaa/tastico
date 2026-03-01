"use client";

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { usePartnerPreview } from "@/hooks/user/apply-for-partner/usePartnerPreview";

import PreviewHeader from "@/components/user/apply-for-partner/preview/PreviewHeader";
import BasicDetailsPreview from "@/components/user/apply-for-partner/preview/BasicDetailsPreview";
import AddressPreview from "@/components/user/apply-for-partner/preview/AddressPreview";
import SkillsPreview from "@/components/user/apply-for-partner/preview/SkillsPreview";
import KycPreview from "@/components/user/apply-for-partner/preview/KycPreview";
import { Spinner } from "@/components/ui/spinner";

export default function PreviewPage() {
  const router = useRouter();
  const { profileId } = useParams<{ profileId: string }>();

  const { data: profile, isLoading, isError } =
    usePartnerPreview();

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Spinner size={36} />
          <p className="text-sm text-muted-foreground text-center">
            Loading preview… / जानकारी लोड हो रही है…
          </p>
        </div>
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError || !profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-center">
          No data found / कोई जानकारी नहीं मिली
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-3xl space-y-4">
        {/* MAIN CARD */}
        <div className="card space-y-4">
          <PreviewHeader
            paymentPending={
              !profile.partnerRegistration || profile.partnerRegistration.paymentId === null
            }
          />

          <BasicDetailsPreview
            yearsOfExperience={profile.yearsOfExperience}
            expertise={profile.expertise}
            serviceCategories={profile.serviceCategories}
          />

          <AddressPreview
            address={profile.addresses?.[0]}
          />

          <SkillsPreview skills={profile.skills} />

          <KycPreview
            profileId={profileId}
            documents={profile.documents}
          />

          {/* ACTION */}
          <div className="flex justify-end pt-2">
            <Button
              onClick={() =>
                router.push(
                  `/user/apply-for-partner/payment/${profileId}`
                )
              }
              className="px-8 h-11 rounded-xl"
            >
              Proceed to Payment / भुगतान के लिए आगे बढ़ें
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
