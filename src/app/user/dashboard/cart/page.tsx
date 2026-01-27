// app/user/dashboard/cart/page.tsx
"use client";

import React from "react";
import CartItemCard from "@/components/cart/CartItemCard";
import CartSummary from "@/components/cart/CartSummary";

import { useCart } from "@/hooks/user/cart/useCart";
import { useRemoveCartItem } from "@/hooks/user/cart/useRemoveCartItem";

export default function CartPage() {
  const { data: cart = [], isLoading } = useCart();
  const removeMutation = useRemoveCartItem();

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto p-6 space-y-4">
        <div className="h-6 w-40 rounded bg-muted animate-pulse" />
        <div className="h-24 rounded bg-muted animate-pulse" />
        <div className="h-24 rounded bg-muted animate-pulse" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="mb-6 text-2xl font-bold text-foreground">
        My Cart
      </h1>

      {cart.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-lg text-muted-foreground">
            Your cart is empty 🛒
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Add items to see them here
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* ITEMS */}
          <div className="space-y-4 md:col-span-2">
            {cart.map((item: any) => (
              <CartItemCard
                key={item.id}
                item={item}
                onRemove={() =>
                  removeMutation.mutate(item.menuItemId)
                }
              />
            ))}
          </div>

          {/* SUMMARY */}
          <CartSummary cart={cart} />
        </div>
      )}
    </div>
  );
}
