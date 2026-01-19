import { Section, Grid, Item } from "@/components/admin/ui";

export default function PersonalDetails({ partner }: { partner: any }) {
  const { user, addresses = [], isPartnerApproved, id, partnerRegistration } =
    partner;

  const isRegistrationApproved =
    partnerRegistration?.isPartnerApproved;

  return (
    <Section title="Personal Details">
      <div className="space-y-2 border-b pb-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">{user.name}</h2>
          <span className="text-sm text-blue-400">
            ID: {id.slice(0, 8)}
          </span>
        </div>

        <div className="flex justify-between text-sm text-gray-600">
          <p>{user.email}</p>
          <p>Phone: {user.phone}</p>
        </div>

        <div className="flex justify-between items-center">
          {isRegistrationApproved && (
            <span className="px-3 py-1 text-xs rounded bg-green-100 text-green-700 font-semibold">
              ✔ Registration Approved
            </span>
          )}

          <p className="font-semibold">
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
      </div>

      <Section title="Address">
        {addresses.length ? (
          addresses.map((a: any) => (
            <div key={a.id} className="border rounded p-3 text-sm">
              <p>{a.line1}</p>
              <p>
                {a.city?.name}, {a.city?.state}
              </p>
              <p>Pincode: {a.pinCode}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No address added</p>
        )}
      </Section>
    </Section>
  );
}
