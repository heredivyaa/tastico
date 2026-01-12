// src/hooks/admin/ingredient/useMenuIngredients.ts

import api from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export function useMenuIngredients(menuItemId: string) {
  return useQuery({
    queryKey: ["menu-ingredients", menuItemId],
    queryFn: async () => {
      const res = await api.get(
        `/admin/dashboard/menu/item/ingredient?menuItemId=${menuItemId}`
      );
      return res.data;
    },
    enabled: !!menuItemId,
  });
}
