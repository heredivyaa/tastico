type Props = {
  paymentPending: boolean;
};

export default function PreviewHeader({ paymentPending }: Props) {
  return (
    <div className="card text-center space-y-2">
      <h1 className="text-2xl font-bold text-foreground">
        Preview Your Details / अपनी जानकारी देखें
      </h1>

      <p className="text-sm text-muted-foreground">
        Please review your information before proceeding <br />
        आगे बढ़ने से पहले अपनी जानकारी जाँच लें
      </p>

      <div className="flex justify-center flex-wrap gap-2 pt-2">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[color:var(--warning-500)/15] text-[color:var(--warning-500)]">
          Approval Pending / स्वीकृति लंबित
        </span>

        {paymentPending && (
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[color:var(--warning-500)/15] text-[color:var(--warning-500)]">
            Registration Payment Pending / पंजीकरण शुल्क लंबित
          </span>
        )}
      </div>
    </div>
  );
}
