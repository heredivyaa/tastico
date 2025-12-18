import { useQuery } from "@tanstack/react-query";
import { menuService } from "@/services/menu.service";

interface Cuisine {
  id: string;
  name: string;
}

interface CuisineResponse {
  cuisines: Cuisine[];
}

export function useCuisines() {
  return useQuery<CuisineResponse>({
    queryKey: ["cuisines"],
    queryFn: menuService.getCuisines,
    staleTime: 1000 * 60 * 10,
  });
}
