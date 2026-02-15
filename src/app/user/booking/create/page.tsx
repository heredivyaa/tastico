"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function BookingCreateEntry() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/user/booking/create/details");
  }, [router]);


  return (
    <div className="min-h-screen flex items-center justify-center">
      Redirecting...
    </div>
  );
}
