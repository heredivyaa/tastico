export default function CommissionBreakdown({
  commission,
}: {
  commission: {
    baseAmount: number;
    partner: {
      percentage: number;
      amount: number;
    };
    platform: {
      percentage: number;
      amount: number;
    };
  };
}) {
  if (!commission) return null;

  return (
    <div className="bg-card text-card-foreground rounded-xl border border-border shadow-sm p-5 space-y-3">
      <h2 className="text-xl font-semibold">
        Commission & Settlement
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
        <p>
          <span className="font-semibold">
            Service Amount (Excl. Ingredients):
          </span>{" "}
          ₹{commission.baseAmount}
        </p>

        <p className="text-green-600 font-semibold">
          Partner Share ({commission.partner.percentage}%): ₹
          {commission.partner.amount}
        </p>

        <p className="text-muted-foreground">
          Platform Fee ({commission.platform.percentage}%): ₹
          {commission.platform.amount}
        </p>
      </div>
    </div>
  );
}
