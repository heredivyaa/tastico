"use client";

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { usePartnerPreview } from "@/hooks/user/apply-for-partner/usePartnerPreview";

import PreviewHeader from "@/components/user/apply-for-partner/preview/PreviewHeader";
import BasicDetailsPreview from "@/components/user/apply-for-partner/preview/BasicDetailsPreview";
import AddressPreview from "@/components/user/apply-for-partner/preview/AddressPreview";
import SkillsPreview from "@/components/user/apply-for-partner/preview/SkillsPreview";
import KycPreview from "@/components/user/apply-for-partner/preview/KycPreview";

export default function PreviewPage() {
  const router = useRouter();
  const { profileId } = useParams<{ profileId: string }>();

  const { data: profile, isLoading, isError } =
    usePartnerPreview();

  if (isLoading)
    return (
      <div className="p-6 text-center">
        Loading preview… / जानकारी लोड हो रही है…
      </div>
    );

  if (isError || !profile)
    return (
      <div className="p-6 text-center">
        No data found / कोई जानकारी नहीं मिली
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center py-10 px-4">
      <div className="p-1 max-w-3xl p-4  bg-gray-100 rounded-2xl">
        <div className="mx-auto space-y-2">

          <PreviewHeader
            paymentPending={
              profile.partnerRegistration.paymentId === null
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

          <KycPreview profileId={profileId} documents={profile.documents} />

          <div className="flex justify-end">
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
