"use client";

type Bill = {
  cookCharge: number;
  chefCharge: number;
  waiterCharge: number;
  bartenderCharge: number;
  cleanerCharge: number;

  menuTotal: number;
  guestRate: number;
  guestCount: number;
  guestAmount: number;

  eventCharges: number;
  platformFee: number;

  ingredientTotal: number;
  ingredientsOrdered: boolean;
  ingredientsPaid: boolean;

  totalAmount: number;
};

export default function BillBreakdown({ bill }: { bill: Bill }) {
  const services = [
    { label: "Cook", amount: bill.cookCharge },
    { label: "Chef", amount: bill.chefCharge },
    { label: "Waiter", amount: bill.waiterCharge },
    { label: "Bartender", amount: bill.bartenderCharge },
    { label: "Cleaner", amount: bill.cleanerCharge },
  ].filter((s) => s.amount > 0);

  return (
    <div className="bg-card border border-border rounded-xl p-5 space-y-4 shadow-sm">
      <h2 className="text-xl font-semibold">Bill Breakdown</h2>

      {/* SERVICES */}
      {services.map((s) => (
        <div
          key={s.label}
          className="flex justify-between text-sm"
        >
          <span className="text-muted-foreground">
            {s.label}
          </span>
          <span className="font-medium">₹{s.amount}</span>
        </div>
      ))}

      {/* GUESTS */}
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">
          Guests ({bill.guestCount} × ₹{bill.guestRate})
        </span>
        <span className="font-medium">
          ₹{bill.guestAmount}
        </span>
      </div>

      {/* MENU */}
      {bill.menuTotal > 0 && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            Menu Total
          </span>
          <span className="font-medium">
            ₹{bill.menuTotal}
          </span>
        </div>
      )}

      {/* EVENT */}
      {bill.eventCharges > 0 && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            Event Charges
          </span>
          <span className="font-medium">
            ₹{bill.eventCharges}
          </span>
        </div>
      )}

      {/* INGREDIENTS */}
      {bill.ingredientsOrdered && (
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-2">
            Ingredients
            {bill.ingredientsPaid ? (
              <span className="text-xs text-success-500">
                (Paid)
              </span>
            ) : (
              <span className="text-xs text-error-500">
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

      {/* PLATFORM */}
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">
          Platform Fee
        </span>
        <span className="font-medium">
          ₹{bill.platformFee}
        </span>
      </div>

      {/* TOTAL */}
      <div className="flex justify-between font-semibold border-t pt-3">
        <span>Total Amount</span>
        <span>₹{bill.totalAmount}</span>
      </div>
    </div>
  );
}
