/* ================= HELPERS ================= */

import { getPartnerPercentage } from "./getPartnerPercentage";

export function getPartnerServiceAmount(
  serviceCategory: string,
  billBreakdown: any
): number {
  const percentage = getPartnerPercentage(billBreakdown.totalAmount);

  const applyPercentage = (charge: number) =>
    Math.round((charge * percentage) / 100);

  switch (serviceCategory) {
    case "CHEF":
      return applyPercentage(billBreakdown.chefCharge || 0);

    case "BARTENDER":
      return applyPercentage(billBreakdown.bartenderCharge || 0);

    case "COOK":
      return applyPercentage(billBreakdown.cookCharge || 0);

    case "WAITER":
      return applyPercentage(billBreakdown.waiterCharge || 0);

    case "CLEANER":
      return applyPercentage(billBreakdown.cleanerCharge || 0);

    default:
      return 0;
  }
}
