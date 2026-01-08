"use client";

import React from "react";

interface CartSummaryProps {
  cart: any[];
}

const CartSummary: React.FC<CartSummaryProps> = ({ cart }) => {
  const total = cart.reduce((sum, item) => {
    if (item.menuItem) {
      return sum + item.menuItem.price * item.quantity;
    }
    if (item.eventType) {
      return sum + item.eventType.price;
    }
    return sum;
  }, 0);

  return (
    <div className="border p-4 rounded bg-gray-50">
      <h2 className="text-lg font-semibold mb-2">Summary</h2>

      <p className="flex justify-between">
        <span>Total Items</span>
        <span>{cart.length}</span>
      </p>

      <p className="flex justify-between font-bold mt-2">
        <span>Total Amount</span>
        <span>₹{total}</span>
      </p>

      <button className="w-full bg-green-600 text-white py-2 mt-4 rounded">
        Proceed to Checkout
      </button>
    </div>
  );
};

export default CartSummary;
