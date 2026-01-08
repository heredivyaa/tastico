"use client";

import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "@/lib/api"; // 👈 your axios instance

type CartType = "MENU_ITEM";

interface AddToCartButtonProps {
  type: CartType;
  menuItemId: string;
  alreadyInCart: boolean;
  cartQuantity: number;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  type,
  menuItemId,
  alreadyInCart,
  cartQuantity,
}) => {
  const [qty, setQty] = useState(cartQuantity);

  // ---------------- ADD / UPDATE MUTATION ----------------
  const addMutation = useMutation({
    mutationFn: async (quantity: number) => {
      return api.post("/users/cart/add", {
        type,
        menuItemId,
        quantity,
      });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to update cart");
    },
  });

  // ---------------- REMOVE MUTATION ----------------
  const removeMutation = useMutation({
    mutationFn: async () => {
      return api.delete("/users/cart/remove", {
        data: {
          menuItemId,
        },
      });
    },
    onError: (error: any) => {
      toast.error(error?.message || "Failed to remove item");
    },
  });

  // ---------------- HANDLERS ----------------
  const handleAdd = () => {
    addMutation.mutate(1, {
      onSuccess: () => {
        setQty(1);
        toast.success("Added to cart");
      },
    });
  };

  const handleIncrease = () => {
    addMutation.mutate(1, {
      onSuccess: () => setQty((prev) => prev + 1),
    });
  };

  const handleDecrease = () => {
    if (qty === 1) {
      removeMutation.mutate(undefined, {
        onSuccess: () => {
          setQty(0);
          toast.info("Removed from cart");
        },
      });
      return;
    }

    addMutation.mutate(-1, {
      onSuccess: () => setQty((prev) => prev - 1),
    });
  };

  const loading = addMutation.isPending || removeMutation.isPending;

  // ---------------- UI ----------------
  if (!alreadyInCart || qty === 0) {
    return (
      <button
        onClick={handleAdd}
        disabled={loading}
        className="bg-black text-white text-xs px-3 py-1 rounded disabled:opacity-50"
      >
        {loading ? "Adding..." : "Add"}
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2 border rounded px-2 py-1">
      <button
        onClick={handleDecrease}
        disabled={loading}
        className="text-lg font-bold px-2 disabled:opacity-50"
      >
        −
      </button>

      <span className="text-sm font-semibold">{qty}</span>

      <button
        onClick={handleIncrease}
        disabled={loading}
        className="text-lg font-bold px-2 disabled:opacity-50"
      >
        +
      </button>
    </div>
  );
};

export default AddToCartButton;
