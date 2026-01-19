import { Section, Grid, Item } from "@/components/admin/ui";

export default function BankAndPaymentDetails({
  documents,
  partnerRegistration,
}: {
  documents: any;
  partnerRegistration: any;
}) {
  return (
    <>
      {/* ================= BANK DETAILS ================= */}
      <Section title="Bank Details">
        {documents?.bankAccountNumber ? (
          <Grid>
            <Item label="Account Number">
              {documents.bankAccountNumber}
            </Item>
            <Item label="IFSC Code">{documents.ifscCode}</Item>
            <Item label="UPI ID">{documents.upiId}</Item>
            <Item label="PAN Number">{documents.panNumber}</Item>
          </Grid>
        ) : (
          <p className="text-gray-500">Bank details not provided</p>
        )}
      </Section>

      {/* ================= PAYMENT DETAILS ================= */}
      <Section title="Payment Status">
        {partnerRegistration?.payment ? (
          <Grid>
            <Item label="Amount">
              ₹{partnerRegistration.payment.amount}
            </Item>
            <Item label="Status">
              {partnerRegistration.payment.status}
            </Item>
            <Item label="Order ID">
              {partnerRegistration.payment.razorpayOrderId}
            </Item>
            <Item label="Payment ID">
              {partnerRegistration.payment.razorpayPaymentId}
            </Item>
          </Grid>
        ) : (
          <p className="text-red-600 font-semibold">
            Payment not completed
          </p>
        )}
      </Section>
    </>
  );
}
