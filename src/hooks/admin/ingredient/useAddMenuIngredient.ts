// src/hooks/admin/ingredient/useAddMenuIngredient.ts

import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type Payload = {
  menuItemId: string;
  ingredientId: string;
  quantity: number;
  unit: "GM" | "ML";
};

export function useAddMenuIngredient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: Payload) => {
      return api.post(
        "/admin/dashboard/menu/item/ingredient/add",
        payload
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["menu-ingredients", variables.menuItemId],
      });
    },
  });
}
