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
        router.replace(`/user/apply-for-partner/preview-details/${profileId}`);
        return;
      }

      router.replace(`/user/apply-for-partner/success/${profileId}`);
    }

    checkStatus();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center  px-4 py-10">
      <div className="bg-white rounded-2xl shadow-sm p-8 max-w-sm w-full text-center space-y-4">

        {/* Spinner */}
        <div className="flex justify-center">
          <div className="h-10 w-10 border-4 border-gray-200 border-t-black rounded-full animate-spin" />
        </div>

        {/* Text */}
        <h1 className="text-lg font-semibold text-gray-900">
          Checking Your Application
        </h1>

        <p className="text-sm text-gray-500">
          Please wait while we verify your partner onboarding status.
        </p>

        {/* Optional hint */}
        <p className="text-xs text-gray-400">
          This usually takes just a few seconds
        </p>
      </div>
    </div>
  );
}
