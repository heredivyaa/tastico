"use client";

type Payment = {
  id: string;
  purpose: "BOOKING" | "INGREDIENT" | string;
  amount: number;
  status: string;
  razorpayOrderId: string;
  razorpayPaymentId?: string | null;
  createdAt: string;
};

export default function PaymentDetails({
  payments,
}: {
  payments: Payment[];
}) {
  if (!payments || payments.length === 0) return null;

  return (
    <div className="bg-card border border-border rounded-xl p-5 space-y-4 shadow-sm">
      <h2 className="text-xl font-semibold text-foreground">
        Payments
      </h2>

      {payments.map((p) => {
        const isCompleted = p.status === "COMPLETED";

        return (
          <div
            key={p.id}
            className="border border-border rounded-lg p-4 text-sm space-y-2 bg-background"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">
                {p.purpose === "BOOKING"
                  ? "Booking Payment"
                  : "Ingredient Payment"}
              </span>

              <span
                className={`px-2 py-1 rounded-full text-xs font-medium
                  ${
                    isCompleted
                      ? "bg-[var(--success-500)]/15 text-[var(--success-500)]"
                      : "bg-[var(--warning-500)]/15 text-[var(--warning-500)]"
                  }
                `}
              >
                {p.status}
              </span>
            </div>

            {/* BODY */}
            <p className="text-muted-foreground">
              <strong className="text-foreground">Amount:</strong>{" "}
              ₹{p.amount}
            </p>

            <p className="text-xs text-muted-foreground break-all">
              Order ID: {p.razorpayOrderId}
            </p>

            {p.razorpayPaymentId && (
              <p className="text-xs text-muted-foreground break-all">
                Payment ID: {p.razorpayPaymentId}
              </p>
            )}

            <p className="text-xs text-muted-foreground">
              {new Date(p.createdAt).toLocaleString()}
            </p>
          </div>
        );
      })}
    </div>
  );
}
