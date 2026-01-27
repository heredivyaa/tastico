// hooks/user/cart/useRemoveCartItem.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { toast } from "react-toastify";
import { cartKeys } from "./cart.keys";

export const useRemoveCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (menuItemId: string) =>
      api.delete("/users/cart/remove", {
        data: { menuItemId },
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: cartKeys.all,
      });
      toast.info("Item removed from cart");
    },

    onError: (err: any) => {
      toast.error(err?.message || "Failed to remove item");
    },
  });
};
