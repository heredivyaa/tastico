"use client";

import { useParams, useRouter } from "next/navigation";
import GoToBackButton from "@/components/shared/GoToBackButton";
import { usePartnerDetails } from "@/hooks/admin/partner/usePartnerDetails";
import { useTogglePartnerApproval } from "@/hooks/admin/partner/useTogglePartnerApproval";
import { useApprovePartner } from "@/hooks/admin/partner/useApprovePartner";
import { adminService } from "@/services/admin.service";
import { Grid, ImageBox, Item, Section } from "@/components/admin/ui";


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

  const {
    user,
    documents,
    addresses = [],
    skills = [],
    partnerRegistration,
    isPartnerApproved,
    yearsOfExperience,
    expertise,
    serviceCategories,
    preferredLocations,
  } = partner;

  const isRegistrationApproved = partnerRegistration?.isPartnerApproved;

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto space-y-8 bg-white border rounded-xl shadow">
      <GoToBackButton />

      {/* ================= HEADER ================= */}
      <div className="border-b pb-4 space-y-1">
        <h1 className="text-xl sm:text-3xl font-bold">{user.name}</h1>
        <p className="text-sm text-gray-600">{user.email}</p>
        <p className="text-sm text-gray-600">{user.phone}</p>

        {isRegistrationApproved && (
          <span className="inline-block mt-2 px-3 py-1 text-xs rounded bg-green-100 text-green-700 font-semibold">
            ✔ Registration Approved
          </span>
        )}

        <p className="mt-2 font-semibold">
          Status:{" "}
          <span
            className={
              isPartnerApproved ? "text-green-600" : "text-red-600"
            }
          >
            {isPartnerApproved ? "Active" : "Not Active"}
          </span>
        </p>
      </div>

      {/* ================= BASIC DETAILS ================= */}
      <Section title="Basic Details">
        <Grid>
          <Item label="Experience">{yearsOfExperience} years</Item>
          <Item label="Expertise">{expertise}</Item>
          <Item label="Categories">{serviceCategories?.join(", ")}</Item>
          <Item label="Preferred Locations">
            {preferredLocations?.join(", ")}
          </Item>
        </Grid>
      </Section>

      {/* ================= ADDRESS ================= */}
      <Section title="Address">
        {addresses.length ? (
          addresses.map((a: any) => (
            <div key={a.id} className="border rounded p-3 text-sm">
              <p>{a.line1}</p>
              <p>{a.city?.name}, {a.city?.state}</p>
              <p>Pincode: {a.pinCode}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No address added</p>
        )}
      </Section>

      {/* ================= SKILLS ================= */}
      <Section title="Skills">
        {skills.length ? (
          <ul className="list-disc pl-5 text-sm">
            {skills.map((s: any) => (
              <li key={s.id}>
                <b>{s.category}</b> – {s.detail}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No skills added</p>
        )}
      </Section>

      {/* ================= KYC ================= */}
      <Section title="KYC Documents">
        <Grid>
          <ImageBox label="Aadhaar Front" url={documents?.aadhaarFront?.url} />
          <ImageBox label="Aadhaar Back" url={documents?.aadhaarBack?.url} />
          <ImageBox label="Certificate" url={documents?.certificationImage?.url} />
        </Grid>
      </Section>

      {/* ================= PAYMENT ================= */}
      <Section title="Payment Status">
        {partnerRegistration?.payment ? (
          <Grid>
            <Item label="Amount">₹{partnerRegistration.payment.amount}</Item>
            <Item label="Status">{partnerRegistration.payment.status}</Item>
            <Item label="Order ID">
              {partnerRegistration.payment.razorpayOrderId}
            </Item>
            <Item label="Payment ID">
              {partnerRegistration.payment.razorpayPaymentId}
            </Item>
          </Grid>
        ) : (
          <p className="text-red-600 font-semibold">Payment not completed</p>
        )}
      </Section>

      {/* ================= ACTIONS ================= */}
      <div className="flex flex-wrap gap-3 pt-6 border-t">
        <button
          onClick={() => toggleApproval()}
          disabled={toggleLoading}
          className={`px-6 py-2 rounded text-white ${
            isPartnerApproved ? "bg-red-600" : "bg-green-600"
          }`}
        >
          {toggleLoading
            ? "Updating..."
            : isPartnerApproved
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
                await adminService.rejectPartner(id, "Invalid documents");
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
