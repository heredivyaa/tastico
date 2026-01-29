import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export const useAdminBookings = (filters: any) => {
  return useQuery({
    queryKey: ["admin-bookings", filters],
    queryFn: async () => {
      const res = await api.get("/admin/dashboard/booking/list", {
        params: filters,
      });
      return res.data;
    },
  });
};

