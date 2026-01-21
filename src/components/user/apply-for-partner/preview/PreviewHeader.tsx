type Props = {
  paymentPending: boolean;
};

export default function PreviewHeader({ paymentPending }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 text-center">
      <h1 className="text-2xl font-bold text-gray-900">
        Preview Your Details / अपनी जानकारी देखें
      </h1>
      <p className="text-sm text-gray-500">
        Please review your information before proceeding <br />
        आगे बढ़ने से पहले अपनी जानकारी जाँच लें
      </p>

      <span className="inline-block mt-3 px-3 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">
        Approval Pending / स्वीकृति लंबित
      </span>

      {paymentPending && (
        <span className="ml-2 inline-block mt-3 px-3 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">
          Registration Payment Pending / पंजीकरण शुल्क लंबित
        </span>
      )}
    </div>
  );
}
