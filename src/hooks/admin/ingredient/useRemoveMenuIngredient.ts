// src/hooks/admin/ingredient/useRemoveMenuIngredient.ts

import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type Payload = {
  menuItemId: string;
  ingredientId: string;
};

export function useRemoveMenuIngredient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: Payload) => {
      return api.delete(
        "/admin/dashboard/menu/item/ingredient/remove",
        {
          data: payload,
        }
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["menu-ingredients", variables.menuItemId],
      });
    },
  });
}
