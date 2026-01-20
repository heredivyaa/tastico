import { Section } from "@/components/admin/ui";
import Image from "next/image";

export default function PersonalDetails({ partner }: { partner: any }) {
  const { user, addresses = [], isPartnerApproved, id, partnerRegistration } =
    partner;

  const isRegistrationApproved =
    partnerRegistration?.isPartnerApproved;

  return (
    <Section title="Personal Details">
      <div className="space-y-4 border-b pb-6">
        {/* Avatar + Info */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <Image
            src={user.userImage?.url || "/avatar.png"}
            alt="User profile"
            width={80}
            height={80}
            className="rounded-full object-cover border mx-auto sm:mx-0"
          />

          <div className="flex-1 space-y-2">
            <div className="flex flex-row justify-between items-center gap-1">
              <h2 className="text-xl font-bold text-gray-900 text-center sm:text-left">
                {user.name}
              </h2>
              <span className="text-xs text-blue-500 font-medium text-center sm:text-right">
                ID: {id.slice(0, 8)}
              </span>
            </div>

            <div className="flex flex-row justify-between items-center gap-1 text-sm text-gray-700">
              <p className="text-center sm:text-left">
                {user.email}
              </p>
              <p className="text-center sm:text-right">
                📞 {user.phone}
              </p>
            </div>
          </div>
        </div>

        {/* Status Section */}
        <div className="flex flex-row justify-between items-center gap-2">
          {isRegistrationApproved && (
            <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 font-semibold w-fit mx-auto sm:mx-0">
              ✔ Registration Approved
            </span>
          )}

          <p className="text-sm font-semibold text-center sm:text-right">
            Status:&nbsp;
            <span
              className={
                isPartnerApproved
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              {isPartnerApproved ? "Active" : "Not Active"}
            </span>
          </p>
        </div>
      </div>

      {/* Address Section */}
      <Section title="Address">
        {addresses.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {addresses.map((a: any) => (
              <div
                key={a.id}
                className="border rounded-lg p-4 text-sm space-y-1"
              >
                <p className="font-medium">{a.line1}</p>
                <p className="text-gray-600">
                  {a.city?.name}, {a.city?.state}
                </p>
                <p className="text-gray-600">
                  Pincode: {a.pinCode}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">
            No address added
          </p>
        )}
      </Section>
    </Section>
  );
}
