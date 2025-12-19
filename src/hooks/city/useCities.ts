import { cityService } from "@/services/city.service";
import { City } from "@/types/city";
import { useQuery } from "@tanstack/react-query";

interface CityListResponse {
  cities: City[];
}

export function useCities() {
  return useQuery<CityListResponse>({
    queryKey: ["cities"],
    queryFn: cityService.list,
  });
}
