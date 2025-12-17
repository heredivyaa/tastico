"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import api from "@/lib/api";
import { Button } from "@/components/ui/button";

export default function PartnerApplySuccessPage() {
  const { profileId } = useParams<{ profileId: string }>();
  const router = useRouter();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPreview() {
      try {
        const res = await api.get("/users/apply-for-partner/preview");
        setData(res.data.profile);
      } catch {
        alert("Unable to load payment details");
      } finally {
        setLoading(false);
      }
    }

    loadPreview();
  }, []);

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  if (!data) {
    return <div className="p-6 text-center">No data found</div>;
  }

  const payment = data.partnerRegistration?.payment;

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6 bg-indigo-200">
      {/* ✅ SUCCESS HEADER */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-green-600">
          🎉 Application Submitted Successfully
        </h1>
        <p className="text-gray-600">
          Your partner registration payment was successful.
        </p>
      </div>

      {/* 🧾 RECEIPT CARD */}
      <div className="border rounded-lg p-4 space-y-3 bg-gray-50">
        <h2 className="font-semibold text-lg">Payment Receipt</h2>

        <div className="flex justify-between text-sm">
          <span>Payment Status</span>
          <span className="font-medium text-green-600">
            {payment?.status}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span>Amount Paid</span>
          <span className="font-medium">
            ₹{payment?.amount}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span>Razorpay Order ID</span>
          <span className="font-mono text-xs">
            {payment?.razorpayOrderId}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span>Payment ID</span>
          <span className="font-mono text-xs">
            {payment?.razorpayPaymentId}
          </span>
        </div>
      </div>

      {/* ⏳ NEXT STEPS */}
      <div className="border rounded-lg p-4 space-y-2">
        <h3 className="font-semibold">What happens next?</h3>
        <ul className="list-disc ml-5 text-sm text-gray-600">
          <li>Your profile is under admin verification</li>
          <li>KYC documents will be reviewed</li>
          <li>You’ll be notified once approved</li>
        </ul>
      </div>

      {/* ACTION */}
      <Button
        onClick={() => router.push("/user/dashboard")}
        className="w-full"
      >
        Go to Dashboard
      </Button>
    </div>
  );
}
