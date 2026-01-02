import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export function useUpdateHeroSlide(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      await axios.put(
        `/api/admin/hero-slide/update/${id}`,
        formData
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-hero-slides"],
      });
      queryClient.invalidateQueries({
        queryKey: ["admin-hero-slide", id],
      });
    },
  });
}
