import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export function useAddHeroSlide() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      await axios.post("/api/admin/hero-slide/add", formData);
    },

    onSuccess: () => {
      // 🔄 refresh hero slide list
      queryClient.invalidateQueries({
        queryKey: ["admin-hero-slides"],
      });
    },
  });
}
