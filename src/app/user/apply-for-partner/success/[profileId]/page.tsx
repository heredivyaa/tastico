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
        alert("Unable to load partner details");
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
  const address = data.addresses?.[0];
  const documents = data.documents;

  return (
    <div className="min-h-screen flex items-center justify-center px-2">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-lg p-2 space-y-2 mt-2">

        {/* ✅ SUCCESS HEADER */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-green-600">
            🎉 Application Submitted Successfully
          </h1>
          <p className="text-gray-600">
            Your partner registration payment was successful.
          </p>
        </div>

        {/* 👤 PROFILE INFO */}
        <section className="border rounded-xl p-4 space-y-3">
          <h2 className="font-semibold text-lg">Profile Information</h2>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <p><strong>Profile ID:</strong> {data.id}</p>
            <p><strong>User ID:</strong> {data.userId}</p>
            <p><strong>Experience:</strong> {data.yearsOfExperience} years</p>
            <p><strong>Expertise:</strong> {data.expertise}</p>
            <p>
              <strong>Service Categories:</strong>{" "}
              {data.serviceCategories.join(", ")}
            </p>
            <p>
              <strong>Approval Status:</strong>{" "}
              {data.isPartnerApproved ? "Approved" : "Pending"}
            </p>
          </div>
        </section>

        {/* 📍 ADDRESS */}
        {address && (
          <section className="border rounded-xl p-4 space-y-2">
            <h2 className="font-semibold text-lg">Address</h2>
            <p className="text-sm">
              {address.line1},{" "}
              {address.city?.name},{" "}
              {address.city?.district},{" "}
              {address.city?.state}
            </p>
            <p className="text-sm">Pincode: {address.pinCode}</p>
          </section>
        )}

        {/* 🛠 SKILLS */}
        <section className="border rounded-xl p-4 space-y-2">
          <h2 className="font-semibold text-lg">Skills</h2>
          <ul className="list-disc ml-5 text-sm">
            {data.skills.map((skill: any) => (
              <li key={skill.id}>
                {skill.category} – {skill.detail}
              </li>
            ))}
          </ul>
        </section>

        {/* 📄 DOCUMENTS */}
        <section className="border rounded-xl p-4 space-y-3">
          <h2 className="font-semibold text-lg">Documents</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <a
              href={documents.aadhaarFront?.url}
              target="_blank"
              className="text-blue-600 underline"
            >
              Aadhaar Front
            </a>
            <a
              href={documents.aadhaarBack?.url}
              target="_blank"
              className="text-blue-600 underline"
            >
              Aadhaar Back
            </a>
            <a
              href={documents.certificationImage?.url}
              target="_blank"
              className="text-blue-600 underline"
            >
              Certification Image
            </a>
          </div>

          <div className="text-sm space-y-1">
            <p><strong>Aadhaar No:</strong> {documents.aadhaarNumber}</p>
            <p><strong>PAN No:</strong> {documents.panNumber}</p>
            <p><strong>Bank Account:</strong> {documents.bankAccountNumber}</p>
            <p><strong>IFSC:</strong> {documents.ifscCode}</p>
            <p><strong>UPI ID:</strong> {documents.upiId}</p>
          </div>
        </section>

        {/* 🧾 PAYMENT RECEIPT */}
        {payment && (
          <section className="border rounded-xl p-4 space-y-3 bg-gray-50">
            <h2 className="font-semibold text-lg">Payment Receipt</h2>

            <div className="flex justify-between text-sm">
              <span>Status</span>
              <span className="font-medium text-green-600">
                {payment.status}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span>Amount Paid</span>
              <span className="font-medium">₹{payment.amount}</span>
            </div>

            <div className="text-xs break-all">
              <p><strong>Order ID:</strong> {payment.razorpayOrderId}</p>
              <p><strong>Payment ID:</strong> {payment.razorpayPaymentId}</p>
            </div>
          </section>
        )}

        {/* ⏳ NEXT STEPS */}
        <section className="border rounded-xl p-4 space-y-2">
          <h3 className="font-semibold">What happens next?</h3>
          <ul className="list-disc ml-5 text-sm text-gray-600">
            <li>Your profile is under admin verification</li>
            <li>KYC documents will be reviewed</li>
            <li>You’ll be notified once approved</li>
          </ul>
          <div>
            <div>
              <p className="font-semibold text-gray-900 mb-1">
                संपर्क करें
              </p>
              <p>Customer Support: 📞 +91-XXXXXXXXXX</p>
              <p>Experts Support: 📞 +91-XXXXXXXXXX</p>
              <p>Email: ✉ hello.tastico@gmail.com</p>
            </div>
          </div>
        </section>

        {/* ACTION */}
        <Button
          onClick={() => router.push("/user/dashboard")}
          className="w-full"
        >
          Go to Dashboard
        </Button>
      </div>
    </div>
  );
}
