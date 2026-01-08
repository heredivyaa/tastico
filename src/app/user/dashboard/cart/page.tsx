// app/user/dashboard/cart/page.tsx
"use client";

import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import CartItemCard from "@/components/cart/CartItemCard";
import CartSummary from "@/components/cart/CartSummary";
import api from "@/lib/api";
import { toast } from "react-toastify";

const CartPage = () => {
  const queryClient = useQueryClient();

  // ---------------- FETCH CART ----------------
  const {
    data: cart = [],
    isLoading,
  } = useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await api.get("/users/cart");
      return res.data; // because interceptor returns res.data
    },
  });

  // ---------------- REMOVE ITEM ----------------
  const removeMutation = useMutation({
    mutationFn: async (menuItemId: string) => {
      return api.delete("/users/cart/remove", {
        data: { menuItemId },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.info("Item removed from cart");
    },
    onError: (err: any) => {
      toast.error(err?.message || "Failed to remove item");
    },
  });

  // ---------------- UI STATES ----------------
  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <div className="h-6 w-40 bg-gray-200 rounded animate-pulse" />
        <div className="h-24 bg-gray-200 rounded animate-pulse" />
        <div className="h-24 bg-gray-200 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-white">
        My Cart
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">
            Your cart is empty 🛒
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Add items to see them here
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="md:col-span-2 space-y-4">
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

          {/* Summary */}
          <CartSummary cart={cart} />
        </div>
      )}
    </div>
  );
};

export default CartPage;
