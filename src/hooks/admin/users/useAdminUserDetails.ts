import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export const useAdminUserDetails = (id: string) => {
  return useQuery({
    queryKey: ["admin-user-details", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await api.get(
        `/admin/dashboard/users/get/${id}`
      );
      return res.data.user;
    },
    staleTime: 1000 * 60 * 5,
  });
};
