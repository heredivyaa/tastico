export default function BillBreakdown({
  menuTotal,
  guestCount,
  platformFee,
  eventPrice,
  totalAmount,
}: any) {
  return (
    <div className="bg-gray-50 rounded-lg border p-5 space-y-2">
      <Row label="Menu Total" value={menuTotal} />
      <Row
        label="Guest Charges"
        value={guestCount === 1 ? 100 : guestCount * 60}
      />
      <Row label="Event Charges" value={eventPrice} />
      <Row label="Platform Fee" value={platformFee} />

      <div className="flex justify-between font-bold text-lg border-t pt-2">
        <span>Total Amount</span>
        <span>₹{totalAmount}</span>
      </div>
    </div>
  );
}

const Row = ({ label, value }: any) => (
  <div className="flex justify-between">
    <span>{label}</span>
    <span>₹{value}</span>
  </div>
);
