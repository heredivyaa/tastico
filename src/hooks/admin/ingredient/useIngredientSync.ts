// src/hooks/admin/ingredient/useIngredientSync.ts
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useIngredientSync() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => {
      const fd = new FormData();
      fd.append("file", file);
      return api.post("/admin/dashboard/ingredient/sync", fd);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ingredients"] });
    },
  });
}
