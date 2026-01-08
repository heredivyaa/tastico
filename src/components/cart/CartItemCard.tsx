"use client";

import React from "react";

interface CartItemCardProps {
  item: any;
  onRemove: (id: string) => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({ item, onRemove }) => {
  return (
    <div className="flex justify-between bg-white items-center border p-4 rounded mb-3">
      <div>
        {item.menuItem && (
          <>
            <p className="font-semibold">{item.menuItem.name}</p>
            <p className="text-sm text-gray-500">
              Qty: {item.quantity} • ₹{item.menuItem.price}
            </p>
          </>
        )}

        {item.partner && (
          <p className="font-semibold">
            Partner: {item.partner.user?.name ?? "Partner"}
          </p>
        )}

        {item.eventType && (
          <p className="font-semibold">
            Event: {item.eventType.name}
          </p>
        )}
      </div>

      <button
        onClick={() => onRemove(item.id)}
        className="text-red-600 hover:underline rounded-xl border-red-700 border-2 p-2"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItemCard;
