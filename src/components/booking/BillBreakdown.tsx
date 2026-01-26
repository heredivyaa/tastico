"use client";

type BillBreakdownProps = {
  bill: {
    services?: Record<string, number>;
    guestCharges: {
      guestCount: number;
      rate: number;
      amount: number;
    };
    menuTotal: number;
    eventCharges: number;
    platformFee: number;
    ingredientTotal?: number;
    ingredientsOrdered?: boolean;
    ingredientsPaid?: boolean;
    totalAmount: number;
  };
};

export default function BillBreakdown({ bill }: BillBreakdownProps) {
  const ingredientAmount = bill?.ingredientTotal ?? 0;

  return (
    <div className="bg-card text-card-foreground rounded-xl border border-border shadow-sm p-5 space-y-4">
      <h2 className="text-xl font-semibold">
        Bill Breakdown
      </h2>

      {/* ================= SERVICES ================= */}
      {bill.services &&
        Object.entries(bill.services).map(
          ([service, price]) =>
            price > 0 && (
              <div
                key={service}
                className="flex justify-between text-sm"
              >
                <span className="text-muted-foreground">
                  {service}
                </span>
                <span className="font-medium">
                  ₹{price}
                </span>
              </div>
            )
        )}

      {/* ================= GUEST CHARGES ================= */}
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">
          Guests ({bill.guestCharges.guestCount} × ₹
          {bill.guestCharges.rate})
        </span>
        <span className="font-medium">
          ₹{bill.guestCharges.amount}
        </span>
      </div>

      {/* ================= MENU ================= */}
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

      {/* ================= EVENT ================= */}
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

      {/* ================= INGREDIENTS ================= */}
      {bill.ingredientsOrdered && (
        <div className="flex justify-between text-sm">
          <span className="flex items-center gap-2 text-muted-foreground">
            Ingredients
            {bill.ingredientsPaid ? (
              <span className="text-xs font-medium text-success-500">
                (Paid)
              </span>
            ) : (
              <span className="text-xs font-medium text-error-500">
                (Not Paid)
              </span>
            )}
          </span>

          <span className="font-medium">
            {bill.ingredientsPaid ? `₹${ingredientAmount}` : "-"}
          </span>
        </div>
      )}

      {/* ================= PLATFORM ================= */}
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">
          Platform Fee
        </span>
        <span className="font-medium">
          ₹{bill.platformFee}
        </span>
      </div>

      {/* ================= TOTAL ================= */}
      <div className="flex justify-between font-semibold border-t border-border pt-3 text-base">
        <span>Total Amount</span>
        <span>
          ₹
          {bill.ingredientsPaid
            ? bill.totalAmount
            : bill.totalAmount - ingredientAmount}
        </span>
      </div>
    </div>
  );
}
