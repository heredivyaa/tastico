import { useMutation, useQueryClient } from "@tanstack/react-query";
import { categoryService } from "@/services/category.service";
import { toast } from "react-toastify";

export const useAddCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { name: string; image: string | null }) =>
      categoryService.add(data),

    onSuccess: () => {
      toast.success("Category added successfully");

      // 🔥 refresh category list
      queryClient.invalidateQueries({
        queryKey: ["category-list"],
      });
    },

    onError: () => {
      toast.error("Failed to add category");
    },
  });
};
