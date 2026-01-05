import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export const useAdminUsers = () => {
  return useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const res = await api.get("/admin/dashboard/users/list");
      return res.data.users;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
