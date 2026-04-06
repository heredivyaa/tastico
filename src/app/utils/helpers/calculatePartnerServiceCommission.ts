

export function calculatePartnerServiceCommission(totalAmount: number) {
  let partnerPercent = 0;
  let platformPercent = 0;

  if (totalAmount >= 5000) {
    partnerPercent = 40;
    platformPercent = 60;
  } else if (totalAmount >= 3000) {
    partnerPercent = 50;
    platformPercent = 50;
  } else if (totalAmount >= 2000) {
    partnerPercent = 60;
    platformPercent = 40;
  } else if (totalAmount >= 1000) {
    partnerPercent = 70;
    platformPercent = 30;
  } else if (totalAmount >= 0) {
    partnerPercent = 100;
    platformPercent = 0;
  }

  const partnerAmount = Math.round((totalAmount * partnerPercent) / 100);
  const platformAmount = totalAmount - partnerAmount;

  return {
    partnerPercent,
    platformPercent,
    partnerAmount,
    platformAmount,
  };
}
