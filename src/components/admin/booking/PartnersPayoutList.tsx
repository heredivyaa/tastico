"use client";

import PartnerPayoutCard, {
  PayoutConfig,
} from "./PartnerPayoutCard";

type Props = {
  partners: any[];
  billBreakdown: any;
  payoutConfig: Record<string, PayoutConfig>;
  loadingPartnerId: string | null;
  onConfigChange: (partnerId: string, value: PayoutConfig) => void;
  onPayout: (partnerId: string) => void;
};

export default function PartnersPayoutList({
  partners,
  billBreakdown,
  payoutConfig,
  loadingPartnerId,
  onConfigChange,
  onPayout,
}: Props) {
  return (
    <div className="space-y-4">
      {partners.map((partner) => (
        <PartnerPayoutCard
          key={partner.partnerId}
          partner={partner}
          billBreakdown={billBreakdown}
          config={payoutConfig[partner.partnerId] || {}}
          loading={loadingPartnerId === partner.partnerId}
          settlement={partner.settlement}
          onChange={(value) =>
            onConfigChange(partner.partnerId, value)
          }
          onPayout={() => onPayout(partner.partnerId)}
        />
      ))}
    </div>
  );
}
