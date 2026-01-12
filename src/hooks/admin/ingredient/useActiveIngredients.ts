// src/hooks/admin/ingredient/useActiveIngredients.ts

import api from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export function useActiveIngredients() {
  return useQuery({
    queryKey: ["active-ingredients"],
    queryFn: async () => {
      const res = await api.get(
        "/admin/dashboard/ingredient/active-ingredients"
      );
      return res.data;
    },
  });
}
