import { useQuery, useMutation } from "@tanstack/react-query";
import { cuisineService } from "@/services/cuisine.service";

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
  });
};
