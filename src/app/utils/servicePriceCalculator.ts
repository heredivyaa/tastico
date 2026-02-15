import { ServiceCategory } from "@/generated/prisma/enums";

export function calculateServicePrice(
  serviceCategory: ServiceCategory,
  guestCount: number
): number {
  switch (serviceCategory) {
    case "BARTENDER":
      if (guestCount <= 5) return guestCount * 300;
      if (guestCount <= 10) return guestCount * 250;
      if (guestCount <= 15) return guestCount * 180;
      if (guestCount <= 20) return guestCount * 150;
      if (guestCount <= 25) return guestCount * 100;
      return guestCount * 95;

    case "WAITER":
      return 999;

    case "CLEANER":
      return 999;

    case "SINGER":
      // Flat price — independent of guests
      return 8499;

    case "CHEF":
    case "COOK":
      // Menu-based pricing handled elsewhere
      return 0;

    default:
      return 0;
  }
}
