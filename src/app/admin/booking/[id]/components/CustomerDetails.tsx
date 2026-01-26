export default function CustomerDetails({ customer }: any) {
  return (
    <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm space-y-4">
      <h2 className="text-xl font-bold">
        Customer Details
      </h2>

      <div className="space-y-2 text-sm">
        <p>
          <span className="text-muted-foreground font-medium">
            Name:
          </span>{" "}
          <span className="font-semibold">
            {customer.user.name}
          </span>
        </p>

        <p>
          <span className="text-muted-foreground font-medium">
            Phone:
          </span>{" "}
          <span className="font-medium">
            {customer.user.phone}
          </span>
        </p>

        <p>
          <span className="text-muted-foreground font-medium">
            Email:
          </span>{" "}
          <span className="font-medium">
            {customer.user.email}
          </span>
        </p>

        <p>
          <span className="text-muted-foreground font-medium">
            Address:
          </span>{" "}
          <span className="font-medium">
            {customer.address?.line1 ?? "-"}
          </span>
        </p>
      </div>
    </div>
  );
}
