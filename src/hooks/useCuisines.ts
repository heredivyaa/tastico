// src/hooks/useMenus.ts
import { useQuery } from "@tanstack/react-query";
import { menuService } from "@/services/menu.service";
import { Cuisine } from "@/types/cuisines";



export function useCuisines() {
  return useQuery<Cuisine[]>({
    queryKey: ["cuisines"],
    queryFn: menuService.list,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
