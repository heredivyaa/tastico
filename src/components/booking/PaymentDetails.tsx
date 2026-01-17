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
    <div className="bg-white rounded-xl shadow p-5 space-y-4">
      <h2 className="text-xl font-semibold">
        Payments
      </h2>

      {payments.map((p) => (
        <div
          key={p.id}
          className="border rounded-lg p-3 text-sm space-y-1"
        >
          <div className="flex justify-between">
            <span className="font-medium">
              {p.purpose === "BOOKING"
                ? "Booking Payment"
                : "Ingredient Payment"}
            </span>

            <span
              className={`px-2 py-1 rounded text-xs ${
                p.status === "COMPLETED"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {p.status}
            </span>
          </div>

          <p>
            <strong>Amount:</strong> ₹{p.amount}
          </p>

          <p className="text-xs text-gray-500">
            Order ID: {p.razorpayOrderId}
          </p>

          {p.razorpayPaymentId && (
            <p className="text-xs text-gray-500">
              Payment ID: {p.razorpayPaymentId}
            </p>
          )}

          <p className="text-xs text-gray-400">
            {new Date(p.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
