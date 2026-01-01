export default function PaymentDetails({ payment }: any) {
  if (!payment) return null;

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Payment</h2>
      <p><b>Status:</b> {payment.status}</p>
      <p><b>Amount:</b> ₹{payment.amount}</p>
      <p className="text-sm text-gray-500">
        Razorpay Order: {payment.razorpayOrderId}
      </p>
    </div>
  );
}
