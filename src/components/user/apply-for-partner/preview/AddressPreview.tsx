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
    <section className="bg-white rounded-2xl shadow-sm p-6 space-y-2">
      <h2 className="font-semibold text-gray-800">
        Address / पता
      </h2>

      {address ? (
        <>
          <p>{address.line1}</p>
          <p className="text-sm text-gray-600">
            {address.city?.name}, {address.city?.state} –{" "}
            {address.pinCode}
          </p>
        </>
      ) : (
        <p>—</p>
      )}
    </section>
  );
}
