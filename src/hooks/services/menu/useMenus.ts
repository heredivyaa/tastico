import api from "@/lib/api";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import axios from "axios";

type UseMenusParams = {
  categoryId?: string;
  cuisineId?: string;
};

export const useMenus = ({
  categoryId,
  cuisineId,
}: UseMenusParams) => {
  return useQuery({
    queryKey: ["menus", categoryId, cuisineId],
    queryFn: async () => {
      const res = await api.get("/services/menus/list", {
        params: {
          categoryId: categoryId || undefined,
          cuisineId: cuisineId || undefined,
        },
      });
      return res.data.menus ?? [];
    },

    // ✅ React Query v5 way
    placeholderData: keepPreviousData,
  });
};
