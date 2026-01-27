type Props = {
  address?: {
    line1?: string;
    pinCode?: string;
    city?: {
      name?: string;
      state?: string;
    };
  };
};

export default function AddressPreview({ address }: Props) {
  return (
    <section className="card space-y-2">
      <h2 className="font-semibold text-foreground">
        Address / पता
      </h2>

      {address ? (
        <>
          <p className="text-sm text-foreground">
            {address.line1 ?? "—"}
          </p>

          <p className="text-sm text-muted-foreground">
            {address.city?.name}
            {address.city?.state
              ? `, ${address.city.state}`
              : ""}
            {address.pinCode ? ` – ${address.pinCode}` : ""}
          </p>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">—</p>
      )}
    </section>
  );
}
