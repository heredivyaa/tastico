import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export const useViewOtp = (bookingId: string) => {
  return useQuery({
    queryKey: ["admin-booking-otp", bookingId],
    enabled: !!bookingId,
    queryFn: async () => {
      const res = await api.get(
        `/admin/dashboard/booking/otp/view/${bookingId}`
      );
      return res.data.data;
    },
  });
};
