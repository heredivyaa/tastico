"use client";

type Bill = {
  cookCharge: number;
  chefCharge: number;
  waiterCharge: number;
  bartenderCharge: number;
  cleanerCharge: number;
  singerCharge: number;

  menuTotal: number;
  guestRate: number;
  guestCount: number;
  guestAmount: number;

  eventCharges: number;
  platformFee: number;

  ingredientTotal: number;
  ingredientsOrdered: boolean;
  ingredientsPaid: boolean;

  additionalChargeLabel?: string | null;
  additionalChargeAmount?: number;

  totalAmount: number;
};

export default function BillBreakdown({ bill }: { bill: Bill }) {
  const services = [
    { label: "Cook", amount: bill.cookCharge },
    { label: "Chef", amount: bill.chefCharge },
    { label: "Waiter", amount: bill.waiterCharge },
    { label: "Bartender", amount: bill.bartenderCharge },
    { label: "Cleaner", amount: bill.cleanerCharge },
    { label: "Singer", amount: bill.singerCharge }, // ✅ added
  ].filter((s) => s.amount > 0);

  return (
    <div className="bg-card border border-border rounded-xl p-5 space-y-4 shadow-sm">
      <h2 className="text-xl font-semibold">Bill Breakdown</h2>

      {/* SERVICES */}
      {services.map((s) => (
        <Row key={s.label} label={s.label} value={s.amount} />
      ))}

      {/* GUESTS — only if applicable */}
      {bill.guestAmount > 0 && (
        <Row
          label={`Guests (${bill.guestCount} × ₹${bill.guestRate})`}
          value={bill.guestAmount}
        />
      )}

      {/* MENU */}
      {bill.menuTotal > 0 && (
        <Row label="Menu Total" value={bill.menuTotal} />
      )}

      {/* EVENT */}
      {bill.eventCharges > 0 && (
        <Row label="Event Charges" value={bill.eventCharges} />
      )}

      {/* INGREDIENTS */}
      {bill.ingredientsOrdered && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-2">
            Ingredients
            {bill.ingredientsPaid ? (
              <span className="text-xs text-green-600">
                (Paid)
              </span>
            ) : (
              <span className="text-xs text-red-600">
                (Unpaid)
              </span>
            )}
          </span>
          <span className="font-medium">
            {bill.ingredientsPaid
              ? `₹${bill.ingredientTotal}`
              : "-"}
          </span>
        </div>
      )}

      {/* ADDITIONAL (Admin-added) */}
      {(bill.additionalChargeAmount ?? 0) > 0 && (
        <Row
          label={`Additional: ${bill.additionalChargeLabel ?? "Extra Charge"}`}
          value={bill.additionalChargeAmount!}
        />
      )}

      {/* PLATFORM */}
      <Row label="Platform Fee" value={bill.platformFee} />

      {/* TOTAL */}
      <div className="flex justify-between font-semibold border-t pt-3 text-lg">
        <span>Total Amount</span>
        <span className="text-primary">
          ₹{bill.totalAmount}
        </span>
      </div>
    </div>
  );
}

/* ---------------- Reusable Row Component ---------------- */
const Row = ({
  label,
  value,
}: {
  label: string;
  value: number;
}) => (
  <div className="flex justify-between text-sm">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium">₹{value}</span>
  </div>
);
