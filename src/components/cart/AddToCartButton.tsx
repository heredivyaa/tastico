"use client";

import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "@/lib/api";

type CartType = "MENU_ITEM";

interface AddToCartButtonProps {
  type: CartType;
  menuItemId: string;
  alreadyInCart: boolean;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  type,
  menuItemId,
  alreadyInCart,
}) => {
  const queryClient = useQueryClient();

  // -------- ADD --------
  const addMutation = useMutation({
    mutationFn: async () => {
      return api.post("/users/cart/add", {
        type,
        menuItemId,
        quantity: 1,
      });
    },
    onSuccess: () => {
      toast.success("Added to cart");

      // 🔥 REFRESH DATA
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["menus"] });
      queryClient.invalidateQueries({ queryKey: ["services-overview"] });
      queryClient.invalidateQueries({ queryKey: ["menu-detail"] });
    },
    onError: (err: any) => {
      toast.error(err?.message || "Failed to add item");
    },
  });

  // -------- REMOVE --------
  const removeMutation = useMutation({
    mutationFn: async () => {
      return api.delete("/users/cart/remove", {
        data: { menuItemId },
      });
    },
    onSuccess: () => {
      toast.info("Removed from cart");

      // 🔥 REFRESH DATA
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      queryClient.invalidateQueries({ queryKey: ["menus"] });
      queryClient.invalidateQueries({ queryKey: ["services-overview"] });
      queryClient.invalidateQueries({ queryKey: ["menu-detail"] });
    },
    onError: (err: any) => {
      toast.error(err?.message || "Failed to remove item");
    },
  });

  const loading = addMutation.isPending || removeMutation.isPending;

  if (!alreadyInCart) {
    return (
      <button
        onClick={() => addMutation.mutate()}
        disabled={loading}
        className="px-4 py-1.5 text-xs font-semibold rounded-full border border-green-600 text-green-600 hover:bg-green-50 transition"
      >
        {loading ? "ADDING..." : "ADD TO CART"}
      </button>
    );
  }

  return (
    <button
      onClick={() => removeMutation.mutate()}
      disabled={loading}
      className="px-4 py-1.5 text-xs font-semibold rounded-full border border-red-500 text-red-500 hover:bg-red-50 transition"
    >
      {loading ? "REMOVING..." : "REMOVE"}
    </button>
  );
};

export default AddToCartButton;
