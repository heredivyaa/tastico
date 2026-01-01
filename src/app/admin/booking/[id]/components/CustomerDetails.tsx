export default function CustomerDetails({ customer }: any) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Customer Details</h2>
      <p><b>Name:</b> {customer.user.name}</p>
      <p><b>Phone:</b> {customer.user.phone}</p>
      <p><b>Email:</b> {customer.user.email}</p>
      <p><b>Address:</b> {customer.address?.line1 ?? "-"}</p>
    </div>
  );
}
