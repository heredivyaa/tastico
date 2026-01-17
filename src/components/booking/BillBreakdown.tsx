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

export default function BillBreakdown({
  bill,
}: BillBreakdownProps) {
  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-3">
      <h2 className="text-xl font-semibold">
        Bill Breakdown
      </h2>

      {/* SERVICES */}
      {bill.services &&
        Object.entries(bill.services).map(
          ([service, price]) =>
            price > 0 && (
              <div
                key={service}
                className="flex justify-between text-sm"
              >
                <span>{service}</span>
                <span>₹{price}</span>
              </div>
            )
        )}

      {/* GUEST CHARGES */}
      <div className="flex justify-between text-sm">
        <span>
          Guests ({bill.guestCharges.guestCount} × ₹
          {bill.guestCharges.rate})
        </span>
        <span>₹{bill.guestCharges.amount}</span>
      </div>

      {/* MENU */}
      {bill.menuTotal > 0 && (
        <div className="flex justify-between text-sm">
          <span>Menu Total</span>
          <span>₹{bill.menuTotal}</span>
        </div>
      )}

      {/* EVENT */}
      {bill.eventCharges > 0 && (
        <div className="flex justify-between text-sm">
          <span>Event Charges</span>
          <span>₹{bill.eventCharges}</span>
        </div>
      )}

      {/* INGREDIENTS */}
      {bill.ingredientsOrdered && (
        <div className="flex justify-between text-sm">
          <span>
            Ingredients{" "}
            {bill.ingredientsPaid && (
              <span className="text-green-600 text-xs">
                (Paid)
              </span>
            )}
          </span>
          <span>₹{bill.ingredientTotal}</span>
        </div>
      )}

      {/* PLATFORM */}
      <div className="flex justify-between text-sm">
        <span>Platform Fee</span>
        <span>₹{bill.platformFee}</span>
      </div>

      {/* TOTAL */}
      <div className="flex justify-between font-bold border-t pt-2">
        <span>Total Amount</span>
        <span>₹{bill.totalAmount}</span>
      </div>
    </div>
  );
}
