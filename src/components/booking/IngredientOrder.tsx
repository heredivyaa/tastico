"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";

type IngredientItem = {
  ingredientId: string;
  name: string;
  unit: string;
  quantity: number;
  pricePreview: number;
};

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function IngredientOrder({
  booking,
  onSuccess,
}: {
  booking: any;
  onSuccess?: () => void;
}) {
  const bookingId: string = booking.id;
  const bill = booking.billBreakdown;

  const [items, setItems] = useState<IngredientItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  /* ---------------- FETCH INGREDIENT PREVIEW ---------------- */
  useEffect(() => {
    async function loadIngredients() {
      const res = await api.get(
        `/users/booking/${bookingId}/ingredients`
      );
      setItems(res.data.items);
    }

    loadIngredients();
  }, [bookingId]);

  /* ---------------- CALCULATE TOTAL ---------------- */
  useEffect(() => {
    const sum = items.reduce(
      (acc, i) => acc + i.pricePreview,
      0
    );
    setTotal(sum);
  }, [items]);

  /* ---------------- SAVE INGREDIENTS ---------------- */
  const saveIngredients = async () => {
    try {
      setLoading(true);

      await api.post(`/users/booking/${bookingId}/ingredients`, {
        items: items.map((i) => ({
          ingredientId: i.ingredientId,
          quantity: i.quantity,
        })),
      });

      onSuccess?.();
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- PAY INGREDIENTS ---------------- */
  const payIngredients = async () => {
    try {
      setLoading(true);

      const orderRes = await api.post(
        `/users/booking/${bookingId}/ingredients/payment`,
        { action: "create" }
      );

      const { orderId, amount, key } = orderRes.data;

      const razorpay = new window.Razorpay({
        key,
        amount: amount * 100,
        currency: "INR",
        order_id: orderId,
        name: "Ingredient Payment",
        description: "Payment for ingredients",
        handler: async function (response: any) {
          await api.post(
            `/users/booking/${bookingId}/ingredients/payment`,
            {
              action: "verify",
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }
          );

          onSuccess?.();
        },
        theme: {
          color: "#800020", // 🔥 Mehrun – consistent branding
        },
      });

      razorpay.open();
    } catch {
      alert("Ingredient payment failed");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="bg-card border border-border rounded-2xl p-5 space-y-4 shadow-sm">
      <h2 className="text-xl font-semibold text-foreground">
        Ingredients
      </h2>

      {/* ITEMS */}
      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.ingredientId}
            className="flex justify-between text-sm border-b border-border pb-2"
          >
            <span className="text-foreground">
              {item.name}
              <span className="text-muted-foreground">
                {" "}
                ({item.quantity} {item.unit})
              </span>
            </span>
            <span className="font-medium text-foreground">
              ₹{item.pricePreview}
            </span>
          </div>
        ))}
      </div>

      {/* TOTAL */}
      <div className="flex justify-between font-bold text-lg border-t border-border pt-3">
        <span>Total</span>
        <span>₹{total}</span>
      </div>

      {/* ---------------- ACTIONS ---------------- */}

      {/* CASE 1: Not ordered */}
      {bill.ingredientsOrdered === false && (
        <Button
          onClick={saveIngredients}
          disabled={loading || total === 0}
          className="w-full"
        >
          {loading ? "Requesting..." : "Request Ingredients"}
        </Button>
      )}

      {/* CASE 2: Ordered but not paid */}
      {bill.ingredientsOrdered === true &&
        bill.ingredientsPaid !== true && (
          <Button
            onClick={payIngredients}
            disabled={loading || total === 0}
            className="w-full"
          >
            {loading ? "Processing..." : "Pay Ingredients"}
          </Button>
        )}
    </div>
  );
}
