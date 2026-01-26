"use client";

import { useParams } from "next/navigation";
import GoToBackButton from "@/components/shared/GoToBackButton";

import { usePartnerDetails } from "@/hooks/admin/partner/usePartnerDetails";
import { useTogglePartnerApproval } from "@/hooks/admin/partner/useTogglePartnerApproval";
import { useApprovePartner } from "@/hooks/admin/partner/useApprovePartner";
import { useRejectPartner } from "@/hooks/admin/partner/useRejectPartner";

import PersonalDetails from "@/components/admin/partner/PersonalDetails";
import ProfessionalDetails from "@/components/admin/partner/ProfessionalDetails";
import DocumentsDetails from "@/components/admin/partner/DocumentsDetails";
import BankAndPaymentDetails from "@/components/admin/partner/BankAndPaymentDetails";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function PartnerDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const { data: partner, isLoading } = usePartnerDetails(id);
  const { mutate: toggleApproval, isPending: toggleLoading } =useTogglePartnerApproval(id);
  const { mutate: approveRegistration, isPending: approveLoading } =useApprovePartner();
  const { mutate: rejectPartner, isPending: rejectLoading } =useRejectPartner(id);

  if (isLoading)
    return (
      <div className="p-6 text-muted-foreground">
        Loading partner details…
      </div>
    );

  if (!partner)
    return (
      <div className="p-6 text-error-500">
        Partner not found
      </div>
    );

  const isRegistrationApproved =
    partner.partnerRegistration?.isPartnerApproved;

  const isApproved = partner.isPartnerApproved;
  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-4  border border-border rounded-2xl shadow-sm">
      <GoToBackButton />

      {/* ================= DETAILS ================= */}
      <PersonalDetails partner={partner} />
      <ProfessionalDetails partner={partner} />
      <DocumentsDetails documents={partner.documents} />
      <BankAndPaymentDetails
        documents={partner.documents}
        partnerRegistration={partner.partnerRegistration}
      />

      {/* ================= ACTIONS ================= */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-border">
        {/* Toggle Partner Approval */}
        <Button
          onClick={() => toggleApproval()}
          disabled={toggleLoading}
          className={`px-6 py-2 rounded-md text-sm font-medium  transition
            
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
        >
          {toggleLoading
            ? "Updating…"
            : isApproved
            ? "Revoke Approval"
            : "Approve Partner"}
        </Button>

        {/* Registration actions */}
        {!isRegistrationApproved && (
          <>
            <Button
              disabled={approveLoading}
              onClick={() => approveRegistration(id)}
              className="px-6 py-2 rounded-md text-sm font-medium 
                 transition
                disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {approveLoading ? "Approving…" : "Approve Registration"}
            </Button>

            <Button
              disabled={rejectLoading}
              onClick={() => rejectPartner("Invalid documents")}
              className="px-6 py-2 rounded-md text-sm font-medium 
                 transition
                disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {rejectLoading ? "Rejecting…" : "Reject Registration"}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
