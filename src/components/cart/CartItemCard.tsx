"use client";

import React from "react";
import { Button } from "../ui/button";

interface CartItemCardProps {
  item: any;
  onRemove: (id: string) => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({ item, onRemove }) => {
  return (
    <div className="flex justify-between  card">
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

      <Button
        onClick={() => onRemove(item.id)}
      >
        Remove
      </Button>
    </div>
  );
};

export default CartItemCard;
