import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface StatsParams {
  cuisineId?: string;
  categoryId?: string;
}

export function useMenuStats(params: StatsParams) {
  return useQuery({
    queryKey: ["menu-stats", params],
    queryFn: async () => {
      const searchParams = new URLSearchParams();

      if (params.cuisineId)
        searchParams.append("cuisineId", params.cuisineId);
      if (params.categoryId)
        searchParams.append("categoryId", params.categoryId);

      const res = await axios.get(
        "/api/admin/dashboard/menu/stats?" + searchParams.toString()
      );

      return {
        totalCuisines: res.data.data.totalCuisines || 0,
        totalCategories: res.data.data.totalCategories || 0,
        totalMenuItems: res.data.data.totalMenuItems || 0,
      };
    },

    // ✅ v5 replacement for keepPreviousData
    placeholderData: (previousData) => previousData,
  });
}
