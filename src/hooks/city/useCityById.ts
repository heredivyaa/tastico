import { useQuery } from "@tanstack/react-query";
import { cityService } from "@/services/city.service";

export function useCityById(id: string) {
  return useQuery({
    queryKey: ["city", id],
    queryFn: () => cityService.get(id),
    enabled: !!id, // important
  });
}
