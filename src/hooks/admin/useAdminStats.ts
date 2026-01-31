import { useQuery } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service";

export const ADMIN_STATS_QUERY_KEY = ["admin-stats"];

export function useAdminStats() {
  return useQuery({
    queryKey: ADMIN_STATS_QUERY_KEY,
    queryFn: async () => {
      const res = await adminService.getStats();
      return res?.data?.stats;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
}
