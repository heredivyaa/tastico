export default function BankDetailsSection() {
  return (
    <section className="space-y-4">
      <h2 className="font-semibold text-foreground">
        Payment Details / भुगतान विवरण
      </h2>

      <input
        name="bankAccountNumber"
        placeholder="Bank Account Number / बैंक खाता नंबर"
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
        name="ifscCode"
        placeholder="IFSC Code / आईएफएससी कोड"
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

      <input
        name="upiId"
        placeholder="UPI ID / यूपीआई आईडी"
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
    </section>
  );
}
