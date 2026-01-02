import { useQuery } from "@tanstack/react-query";
import { cityService } from "@/services/city.service";

export function useCityList() {
  return useQuery({
    queryKey: ["admin-cities"],
    queryFn: async () => {
      const res = await cityService.list();
      return res.cities ?? [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
