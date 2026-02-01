

export function getPartnerPercentage(totalAmount: number): number {
  if (totalAmount >= 0 && totalAmount <= 999) return 100;
  if (totalAmount >= 1000 && totalAmount <= 1999) return 70;
  if (totalAmount >= 2000 && totalAmount <= 2999) return 60;
  if (totalAmount >= 3000 && totalAmount <= 4999) return 50;
  if (totalAmount >= 5000 && totalAmount <= 6999) return 40;
  if (totalAmount >= 7000) return 40;

  return 0;
}
