import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export function useDeleteHeroSlide() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await axios.delete(`/api/admin/hero-slide/delete/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-hero-slides"],
      });
    },
  });
}
