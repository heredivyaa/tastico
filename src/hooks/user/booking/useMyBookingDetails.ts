import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export const useMyBookingDetails = (bookingId: string) => {
  return useQuery({
    queryKey: ["my-booking-details", bookingId],
    enabled: !!bookingId,
    staleTime: 0, // ✅ ALWAYS refetch when requested
    queryFn: async () => {
      const res = await api.get(`/users/booking/my/${bookingId}`);
      return res.data ?? null;
    },
  });
};
