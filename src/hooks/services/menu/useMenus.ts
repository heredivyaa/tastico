import api from "@/lib/api";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
type UseMenusParams = {
  categoryId?: string;
  cuisineId?: string;
  page?: number;
};

export const useMenus = ({
  categoryId,
  cuisineId,
  page = 1,
}: UseMenusParams) => {
  return useQuery({
    queryKey: ["menus", categoryId, cuisineId, page],
    queryFn: async () => {
      const res = await api.get("/services/menus/list", {
        params: {
          categoryId: categoryId || undefined,
          cuisineId: cuisineId || undefined,
          page,
        },
      });
      return res.data;
    },
    placeholderData: keepPreviousData,
  });
};
