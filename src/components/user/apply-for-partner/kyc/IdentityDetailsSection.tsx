export default function IdentityDetailsSection() {
  return (
    <section className="space-y-4">
      <h2 className="font-semibold text-gray-800">
        Identity Details / पहचान विवरण
      </h2>

      <input
        name="aadhaarNumber"
        placeholder="Aadhaar Number / आधार नंबर"
        maxLength={12}
        className="border rounded-md p-2 w-full"
      />

      <input
        name="panNumber"
        placeholder="PAN Number / पैन नंबर"
        className="border rounded-md p-2 w-full uppercase"
      />
    </section>
  );
}
