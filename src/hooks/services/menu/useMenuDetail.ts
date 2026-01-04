import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export const useMenuDetail = (id?: string) => {
  return useQuery({
    queryKey: ["menu-detail", id],
    enabled: !!id, // ✅ wait until id exists
    queryFn: async () => {
      const res = await api.get(`/services/menus/${id}`);
      return res.data.item;
    },
  });
};
