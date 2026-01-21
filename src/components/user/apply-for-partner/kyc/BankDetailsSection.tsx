export default function BankDetailsSection() {
  return (
    <section className="space-y-4">
      <h2 className="font-semibold text-gray-800">
        Payment Details / भुगतान विवरण
      </h2>

      <input
        name="bankAccountNumber"
        placeholder="Bank Account Number / बैंक खाता नंबर"
        className="border rounded-md p-2 w-full"
      />

      <input
        name="ifscCode"
        placeholder="IFSC Code / आईएफएससी कोड"
        className="border rounded-md p-2 w-full uppercase"
      />

      <input
        name="upiId"
        placeholder="UPI ID / यूपीआई आईडी "
        className="border rounded-md p-2 w-full"
      />
    </section>
  );
}
