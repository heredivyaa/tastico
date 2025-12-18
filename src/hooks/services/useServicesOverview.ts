import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

interface ServicesOverviewResponse {
  partners: any[];
  menus: any[];
  events: any[];
}

export function useServicesOverview() {
  return useQuery<ServicesOverviewResponse>({
    queryKey: ["services-overview"],
    queryFn: async () => {
      const res = await api.get("/services/overview");
      return res.data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
