import { ServiceCategory } from "@/generated/prisma/enums";

export function calculateServicePrice(
  serviceCategory: ServiceCategory,
  guestCount: number
): number {
  if (serviceCategory === "BARTENDER") {
    if (guestCount <= 5) return guestCount * 300;
    if (guestCount <= 10) return guestCount * 250;
    if (guestCount <= 15) return guestCount * 180;
    if (guestCount <= 20) return guestCount * 150;
    if (guestCount <= 25) return guestCount * 100;
    return guestCount * 95;
  }

  if (serviceCategory === "WAITER") {
    return 999;
  }

  if (serviceCategory === "CLEANER") {
    return 999;
  }

  if (serviceCategory === "SINGER") {
    return 1500;
  }

  // CHEF / COOK → menu-based pricing
  return 0;
}
