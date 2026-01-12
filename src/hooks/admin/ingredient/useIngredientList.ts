// src/hooks/admin/ingredient/useIngredientList.ts
import api from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export function useIngredientList() {
  return useQuery({
    queryKey: ["ingredients"],
    queryFn: async () => {
      const res = await api.get("/admin/dashboard/ingredient/list");
      return res.data;
    },
  });
}
