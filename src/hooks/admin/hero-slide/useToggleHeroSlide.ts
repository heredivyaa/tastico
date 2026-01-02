import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export function useToggleHeroSlide() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      isActive,
    }: {
      id: string;
      isActive: boolean;
    }) => {
      await axios.put(`/api/admin/hero-slide/update/${id}`, {
        isActive,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-hero-slides"],
      });
    },
  });
}
