import { Section } from "@/components/admin/ui";
import Image from "next/image";

export default function PersonalDetails({ partner }: { partner: any }) {
  const { user, addresses = [], isPartnerApproved, id, partnerRegistration } =
    partner;

  const isRegistrationApproved =
    partnerRegistration?.isPartnerApproved;

  return (
    <Section title="Personal Details" >
      <div className="space-y-4 border-b border-border pb-6 rounded-2xl p-2">
        {/* Avatar + Info */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <Image
            src={user.userImage?.url || "/avatar.png"}
            alt="User profile"
            width={80}
            height={80}
            className="rounded-full object-cover border border-border mx-auto sm:mx-0"
          />

          <div className="flex-1 space-y-2">
            <div className="flex flex-row justify-between items-center gap-1">
              <h2 className="text-xl font-bold text-foreground text-center sm:text-left">
                {user.name}
              </h2>
              <span className="text-xs text-muted-foreground font-medium text-center sm:text-right">
                ID: {id.slice(0, 8)}
              </span>
            </div>

            <div className="flex flex-row justify-between items-center gap-1 text-sm text-muted-foreground">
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
            <span className="px-3 py-1 text-xs rounded-full
              bg-success-500/15 text-success-500 font-semibold
              w-fit mx-auto sm:mx-0"
            >
              ✔ Registration Approved
            </span>
          )}

          <p className="text-sm font-semibold text-center sm:text-right text-foreground">
            Status:&nbsp;
            <span
              className={
                isPartnerApproved
                  ? "text-success-500"
                  : "text-error-500"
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
                className="border border-border rounded-lg p-4 text-sm space-y-1 bg-card"
              >
                <p className="font-medium text-foreground">
                  {a.line1}
                </p>
                <p className="text-muted-foreground">
                  {a.city?.name}, {a.city?.state}
                </p>
                <p className="text-muted-foreground">
                  Pincode: {a.pinCode}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">
            No address added
          </p>
        )}
      </Section>
    </Section>
  );
}
