import { getPartnerPercentageByBookingAmount } from "./payoutRules";

/* ================= PAYOUT CALCULATOR ================= */

export function calculatePartnerPayout(params: {
  serviceCharge: number;
  totalBookingAmount: number;
  manualPayoutAmount?: number;
}) {
  const {
    serviceCharge,
    totalBookingAmount,
    manualPayoutAmount,
  } = params;

  const partnerPercentage =
    getPartnerPercentageByBookingAmount(totalBookingAmount);

  const partnerAmount =
    manualPayoutAmount !== undefined
      ? manualPayoutAmount
      : serviceCharge;

  return {
    partnerAmount,
    partnerPercentage,
    platformAmount: serviceCharge - partnerAmount,
  };
}
