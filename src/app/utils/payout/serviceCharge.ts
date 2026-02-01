import { ServiceCategory } from "@/generated/prisma/enums";

/* ================= SERVICE CHARGE RESOLVER ================= */

export function getServiceChargeByCategory(
  bill: any,
  category: ServiceCategory | null
): number {
  if (!category) return 0;

  switch (category) {
    case "CHEF":
      return bill.chefCharge || 0;
    case "BARTENDER":
      return bill.bartenderCharge || 0;
    case "COOK":
      return bill.cookCharge || 0;
    case "WAITER":
      return bill.waiterCharge || 0;
    case "CLEANER":
      return bill.cleanerCharge || 0;
    default:
      return 0;
  }
}
