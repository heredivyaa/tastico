// src/hooks/admin/ingredient/useUpdateIngredient.ts
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateIngredient() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...payload }: any) =>
      api.put(`/admin/dashboard/ingredient/update/${id}`, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ingredients"] });
    },
  });
}
