import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function useMenuFilters() {
  return useQuery({
    queryKey: ["menu-filters"],
    queryFn: async () => {
      const [cui, cat] = await Promise.all([
        axios.get("/api/admin/dashboard/menu/cuisine/list"),
        axios.get("/api/admin/dashboard/menu/category/list"),
      ]);

      return {
        cuisines: cui.data.data.cuisines || [],
        categories: cat.data.data.categories || [],
      };
    },
    staleTime: 1000 * 60 * 10, // 10 min
  });
}
