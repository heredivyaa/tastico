import { useQuery } from "@tanstack/react-query";
import { cuisineService } from "@/services/cuisine.service";

export function useCuisineList() {
  return useQuery({
    queryKey: ["admin-cuisines"],
    queryFn: async () => {
      const res = await cuisineService.list();
      return res.data.cuisines ?? [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
