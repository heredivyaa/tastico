export default function IdentityDetailsSection() {
  return (
    <section className="space-y-4">
      <h2 className="font-semibold text-foreground">
        Identity Details / पहचान विवरण
      </h2>

      <input
        name="aadhaarNumber"
        placeholder="Aadhaar Number / आधार नंबर"
        maxLength={12}
        inputMode="numeric"
        className="
          w-full rounded-md
          bg-background
          border border-input
          px-3 py-2
          text-sm text-foreground
          placeholder:text-muted-foreground
          focus:outline-none
          focus:ring-2
          focus:ring-ring
        "
      />

      <input
        name="panNumber"
        placeholder="PAN Number / पैन नंबर"
        className="
          w-full rounded-md
          bg-background
          border border-input
          px-3 py-2
          text-sm text-foreground uppercase
          placeholder:text-muted-foreground
          focus:outline-none
          focus:ring-2
          focus:ring-ring
        "
      />
    </section>
  );
}
