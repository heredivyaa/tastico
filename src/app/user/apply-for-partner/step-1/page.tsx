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
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-xl font-bold">Become a Partner</h1>
      <p className="my-4">Terms & conditions…</p>
      <Button onClick={proceed}>Agree & Continue</Button>
    </div>
  );
}
