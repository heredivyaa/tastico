import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export const useMyBookings = () => {
  return useQuery({
    queryKey: ["my-bookings"],
    queryFn: async () => {
      const res = await api.get("/users/booking/my/list");

      // backend already returns array
      return res.data ?? [];
    },
  });
};
