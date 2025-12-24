import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export const useAdminBookingDetails = (id: string) => {
  return useQuery({
    queryKey: ["admin-booking", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await api.get(`/admin/dashboard/booking/${id}`);
      return res.data;
    },
  });
};
