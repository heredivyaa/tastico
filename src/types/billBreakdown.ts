export type BillBreakdown = {
  /* ---------------- SERVICES ---------------- */
  services: Record<string, number>;

  /* ---------------- GUEST CHARGES ---------------- */
  guestCharges: {
    guestCount: number;
    rate: number;
    amount: number;
  };

  /* ---------------- MENU ---------------- */
  menuTotal: number;

  /* ---------------- INGREDIENT ADDON ---------------- */
  ingredientTotal: number;          // total ingredient cost
  ingredientsOrdered: boolean;       // ingredients saved
  ingredientsPaid: boolean;          // 🔥 payment completed or not

  /* ---------------- EVENT ---------------- */
  eventCharges: number;

  /* ---------------- PLATFORM ---------------- */
  platformFee: number;

  /* ---------------- GRAND TOTAL ---------------- */
  totalAmount: number;               // booking + ingredient (if paid)
};
