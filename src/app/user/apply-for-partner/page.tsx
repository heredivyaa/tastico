"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { userService } from "@/services/user.service";

export default function ApplyPartnerIndex() {
  const router = useRouter();

  useEffect(() => {
    async function checkStatus() {
      const status = await userService.getApplyPartnerStatus();
      console.log("Apply Partner Status:", status);

      // STEP-0 → No profile
      if (!status?.hasProfile || !status.profileId) {
        router.replace("/user/apply-for-partner/step-1");
        return;
      }

      const profileId = status.profileId;

      // STEP-2 → Basic details
      if (!status.hasDetails) {
        router.replace("/user/apply-for-partner/step-2");
        return;
      }

      // STEP-3 → Address + Skills
      if (!status.hasAddress || !status.hasSkills) {
        router.replace(`/user/apply-for-partner/address-skills/${profileId}`);
        return;
      }

      // STEP-4 → KYC
      if (!status.hasKyc) {
        router.replace(`/user/apply-for-partner/kyc/${profileId}`);
        return;
      }

      // STEP-6 → Payment
      if (!status.hasPayment) {
        router.replace(`/user/apply-for-partner/payment/${profileId}`);
        return;
      }

      // STEP-7 → Success / Waiting for approval
      router.replace(`/user/apply-for-partner/success/${status.profileId}`);
    }

    checkStatus();
  }, [router]);

  return (
    <div className="p-6 text-center text-sm text-gray-600">
      Checking application status…
    </div>
  );
}
