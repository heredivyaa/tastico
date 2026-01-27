"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { userService } from "@/services/user.service";

export default function ApplyPartnerIndex() {
  const router = useRouter();

  useEffect(() => {
    async function checkStatus() {
      const status = await userService.getApplyPartnerStatus();

      if (!status?.data.hasProfile || !status.data.profileId) {
        router.replace("/user/apply-for-partner/step-1");
        return;
      }

      const profileId = status.data.profileId;
      const {
        detailsCompleted,
        addressCompleted,
        skillsCompleted,
        kycCompleted,
        paymentCompleted,
      } = status.data.steps;

      if (!detailsCompleted || !addressCompleted || !skillsCompleted) {
        router.replace("/user/apply-for-partner/step-2");
        return;
      }

      if (!kycCompleted) {
        router.replace(`/user/apply-for-partner/kyc/${profileId}`);
        return;
      }

      if (!paymentCompleted) {
        router.replace(
          `/user/apply-for-partner/preview-details/${profileId}`
        );
        return;
      }

      router.replace(`/user/apply-for-partner/success/${profileId}`);
    }

    checkStatus();
  }, [router]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
      <div className="max-w-sm w-full card text-center space-y-4">

        {/* Spinner */}
        <div className="flex justify-center">
          <div
            className="
              h-10 w-10
              rounded-full
              border-4
              border-muted
              border-t-primary
              animate-spin
            "
          />
        </div>

        {/* Text */}
        <h1 className="text-lg font-semibold text-foreground">
          Checking Your Application
        </h1>

        <p className="text-sm text-muted-foreground">
          Please wait while we verify your partner onboarding status.
        </p>

        <p className="text-xs text-muted-foreground">
          This usually takes just a few seconds
        </p>
      </div>
    </div>
  );
}
