// src/hooks/admin/ingredient/useAddIngredient.ts
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useAddIngredient() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: any) =>
      api.post("/admin/dashboard/ingredient/add", payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ingredients"] });
    },
  });
}
