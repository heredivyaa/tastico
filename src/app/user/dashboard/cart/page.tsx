// app/user/dashboard/cart/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import CartItemCard from "@/components/cart/CartItemCard";
import CartSummary from "@/components/cart/CartSummary";

const CartPage = () => {
  const [cart, setCart] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const res = await fetch("/api/users/cart");
      const data = await res.json();

      if (res.ok) {
        setCart(data.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (id: string) => {
    await fetch("/api/users/cart/remove", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cartItemId: id }),
    });

    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  useEffect(() => {
    fetchCart();
  }, []);

  if (loading) {
    return <p className="p-4">Loading cart...</p>;
  }

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Cart Items */}
      <div className="md:col-span-2">
        <h1 className="text-xl font-bold mb-4">My Cart</h1>

        {cart.length === 0 && (
          <p className="text-gray-500">Your cart is empty</p>
        )}

        {cart.map((item) => (
          <CartItemCard
            key={item.id}
            item={item}
            onRemove={removeItem}
          />
        ))}
      </div>

      {/* Summary */}
      <CartSummary cart={cart} />
    </div>
  );
};

export default CartPage;
