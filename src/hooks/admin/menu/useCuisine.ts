import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { cuisineService } from "@/services/cuisine.service";
import { toast } from "react-toastify";

export const useCuisine = (id: string) => {
  return useQuery({
    queryKey: ["cuisine", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await cuisineService.get(id);
      return res.data.cuisine;
    },
  });
};

export const useUpdateCuisine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) => {
      return cuisineService.update(id, data);
    },

    onSuccess: (_, { id }) => {
      toast.success("Cuisine updated successfully");

      // 🔥 detail page update
      queryClient.invalidateQueries({
        queryKey: ["cuisine", id],
      });

      // 🔥 list page update
      queryClient.invalidateQueries({
        queryKey: ["cuisine-list"],
      });
    },

    onError: () => {
      toast.error("Failed to update cuisine");
    },
  });
};
