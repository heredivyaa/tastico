import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export const useAdminBookings = () => {
  return useQuery({
    queryKey: ["admin-bookings"],
    queryFn: async () => {
      const res = await api.get("/admin/dashboard/booking/list");
      return res.data;
    },
  });
};
