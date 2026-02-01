/* ================= PARTNER PAYOUT SLAB RULES ================= */

export function getPartnerPercentageByBookingAmount(
  totalAmount: number
): number {
  if (totalAmount <= 999) return 100;
  if (totalAmount <= 1999) return 70;
  if (totalAmount <= 2999) return 60;
  if (totalAmount <= 4999) return 50;
  if (totalAmount <= 6999) return 40;
  return 40;
}
