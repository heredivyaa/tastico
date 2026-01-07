"use client";

import { Button } from "@/components/ui/button";
import { userService } from "@/services/user.service";
import { useRouter } from "next/navigation";

export default function Step1() {
  const router = useRouter();

  const proceed = async () => {
    await userService.applyForPartner();
    router.push("/user/apply-for-partner/step-2");
  };

  return (
    <div className=" flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl mt-4 shadow-lg p-2 space-y-6">

        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Become a TASTICO Partner
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Please read and accept our Terms & Conditions
          </p>
        </div>

        {/* Terms Box */}
        <div className="h-80 overflow-y-auto border rounded-xl p-4 space-y-4 text-sm text-gray-700 bg-gray-50">
          <p className="font-semibold text-gray-900">
            TASTICO – Taste At Service
          </p>

          <p>
            TASTICO is India’s trusted home-service platform for booking
            professional chefs, cooks, bartenders, waiters, cleaners,
            ingredient delivery, and designer cakes.
          </p>

          <p>
            We bring taste at home and premium hospitality to your comfort —
            for daily meals, birthdays, anniversaries, pooja ceremonies,
            get-togethers, festivals, and corporate events.
          </p>

          <div>
            <p className="font-semibold text-gray-900 mb-1">
              Serving Cities
            </p>
            <p>
              Delhi, Noida, Greater Noida, Gurugram, Ghaziabad, Hyderabad,
              Pune, Chandigarh, Lucknow, Mumbai, Bengaluru, Patna
            </p>
          </div>

          <p>
            All service partners are verified and trained in hygiene and
            safety standards. By applying, you agree to follow TASTICO’s
            service quality, safety, and customer satisfaction policies.
          </p>

          <div>
            <p className="font-semibold text-gray-900 mb-1">Contact</p>
            <p>Customer Support: 📞 +91-XXXXXXXXXX</p>
            <p>Experts Support: 📞 +91-XXXXXXXXXX</p>
            <p>Email: ✉ hello.tastico@gmail.com</p>
          </div>

          <p className="text-xs text-gray-500">
            © 2025 TASTICO. All Rights Reserved.
          </p>
        </div>

        {/* Action */}
        <div className="flex justify-end">
          <Button
            onClick={proceed}
            className="rounded-xl px-6"
          >
            Agree & Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
