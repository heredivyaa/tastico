"use client";

import { useParams, useRouter } from "next/navigation";
import GoToBackButton from "@/components/shared/GoToBackButton";

import { usePartnerDetails } from "@/hooks/admin/partner/usePartnerDetails";
import { useTogglePartnerApproval } from "@/hooks/admin/partner/useTogglePartnerApproval";
import { useApprovePartner } from "@/hooks/admin/partner/useApprovePartner";
import { adminService } from "@/services/admin.service";
import PersonalDetails from "@/components/admin/partner/PersonalDetails";
import ProfessionalDetails from "@/components/admin/partner/ProfessionalDetails";
import DocumentsDetails from "@/components/admin/partner/DocumentsDetails";
import BankAndPaymentDetails from "@/components/admin/partner/BankAndPaymentDetails";



export default function PartnerDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const { data: partner, isLoading } = usePartnerDetails(id);
  const { mutate: toggleApproval, isPending: toggleLoading } =
    useTogglePartnerApproval(id);
  const { mutate: approveRegistration, isPending: approveLoading } =
    useApprovePartner();

  if (isLoading) return <div className="p-4">Loading partner details...</div>;
  if (!partner) return <div className="p-4">Partner not found</div>;

  const isRegistrationApproved =
    partner.partnerRegistration?.isPartnerApproved;

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-8 bg-white border rounded-xl shadow">
      <GoToBackButton />

      {/* ================= DETAILS SECTIONS ================= */}
      <PersonalDetails partner={partner} />
      <ProfessionalDetails partner={partner} />
      <DocumentsDetails documents={partner.documents} />
      <BankAndPaymentDetails
  documents={partner.documents}
  partnerRegistration={partner.partnerRegistration}
/>


      {/* ================= ACTIONS ================= */}
      <div className="flex flex-wrap gap-3 pt-6 border-t">
        <button
          onClick={() => toggleApproval()}
          disabled={toggleLoading}
          className={`px-6 py-2 rounded text-white ${
            partner.isPartnerApproved
              ? "bg-red-600"
              : "bg-green-600"
          }`}
        >
          {toggleLoading
            ? "Updating..."
            : partner.isPartnerApproved
            ? "Revoke Approval"
            : "Approve Partner"}
        </button>

        {!isRegistrationApproved && (
          <>
            <button
              disabled={approveLoading}
              onClick={() => approveRegistration(id)}
              className="px-6 py-2 bg-green-600 text-white rounded"
            >
              Approve Registration
            </button>

            <button
              onClick={async () => {
                await adminService.rejectPartner(
                  id,
                  "Invalid documents"
                );
                router.push("/admin/partner/pending");
              }}
              className="px-6 py-2 bg-red-600 text-white rounded"
            >
              Reject Registration
            </button>
          </>
        )}
      </div>
    </div>
  );
}
