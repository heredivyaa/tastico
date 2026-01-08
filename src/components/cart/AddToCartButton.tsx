"use client";

import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "@/lib/api";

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

  // ---------------- ADD / UPDATE ----------------
  const addMutation = useMutation({
    mutationFn: async (quantity: number) => {
      return api.post("/users/cart/add", {
        type,
        menuItemId,
        quantity,
      });
    },
    onError: (err: any) => {
      toast.error(err?.message || "Failed to update cart");
    },
  });

  // ---------------- REMOVE ----------------
  const removeMutation = useMutation({
    mutationFn: async () => {
      return api.delete("/users/cart/remove", {
        data: { menuItemId },
      });
    },
    onError: (err: any) => {
      toast.error(err?.message || "Failed to remove item");
    },
  });

  const loading = addMutation.isPending || removeMutation.isPending;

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
      onSuccess: () => setQty((p) => p + 1),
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
      onSuccess: () => setQty((p) => p - 1),
    });
  };

  // ---------------- UI ----------------
  if (!alreadyInCart || qty === 0) {
    return (
      <button
        onClick={handleAdd}
        disabled={loading}
        className="
          px-4 py-1.5 text-xs font-semibold
          rounded-full border border-green-600
          text-green-600 bg-white
          hover:bg-green-50
          active:scale-95
          transition
          disabled:opacity-50 disabled:cursor-not-allowed
        "
      >
        {loading ? "ADDING..." : "ADD To Cart"}
      </button>
    );
  }

  return (
    <div
      className="
        flex items-center justify-between
        w-[96px] h-8
        rounded-full border border-green-600
        bg-white
      "
    >
      <button
        onClick={handleDecrease}
        disabled={loading}
        className="
          w-8 h-full text-green-600 font-bold text-lg
          hover:bg-green-50 rounded-l-full
          disabled:opacity-50
        "
      >
        −
      </button>

      <span className="text-sm font-semibold text-gray-800">
        {qty}
      </span>

      <button
        onClick={handleIncrease}
        disabled={loading}
        className="
          w-8 h-full text-green-600 font-bold text-lg
          hover:bg-green-50 rounded-r-full
          disabled:opacity-50
        "
      >
        +
      </button>
    </div>
  );
};

export default AddToCartButton;
