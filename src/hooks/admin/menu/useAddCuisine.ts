import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cuisineService } from "@/services/cuisine.service";
import { toast } from "react-toastify";

export const useAddCuisine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { name: string; image: string }) =>
      cuisineService.add(data),

    onSuccess: () => {
      toast.success("Cuisine added successfully");

      // 🔥 refresh cuisine list automatically
      queryClient.invalidateQueries({
        queryKey: ["cuisine-list"],
      });
    },

    onError: () => {
      toast.error("Something went wrong");
    },
  });
};
