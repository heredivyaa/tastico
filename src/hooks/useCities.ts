// src/hooks/useCities.ts
import { useQuery } from "@tanstack/react-query";
import { cityService } from "@/services/city.service";
import { City } from "@/types/city";

interface CityListResponse {
  cities: City[];
}

export function useCities() {
  return useQuery<CityListResponse>({
    queryKey: ["cities"],
    queryFn: cityService.list,
    staleTime: 1000 * 60 * 10,
  });
}
