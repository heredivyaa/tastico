// src/hooks/admin/ingredient/useToggleIngredientActive.ts
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useToggleIngredientActive() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      api.patch(`/admin/dashboard/ingredient/isactive/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ingredients"] });
    },
  });
}
