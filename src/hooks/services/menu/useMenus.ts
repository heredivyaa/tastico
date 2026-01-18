import api from "@/lib/api";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
type UseMenusParams = {
  categoryId?: string;
  cuisineId?: string;
  search?: string;
  page?: number;
  limit?:number;
};

export const useMenus = ({
  categoryId,
  cuisineId,
  search,
  page = 1,
  limit=16,
}: UseMenusParams) => {
  return useQuery({
    queryKey: ["menus", categoryId, cuisineId, search, page],
    queryFn: async () => {
      const res = await api.get("/services/menus/list", {
        params: {
          categoryId: categoryId || undefined,
          cuisineId: cuisineId || undefined,
          search: search || undefined,
          page,
          limit,
        },
      });
      return res.data;
    },
    placeholderData: keepPreviousData,
  });
};
