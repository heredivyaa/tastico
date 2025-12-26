import { useQuery } from "@tanstack/react-query";
import { partnerService } from "@/services/partner.service";

export const useAssignedBookings = () => {
  return useQuery({
    queryKey: ["partner-assigned-bookings"],
    queryFn: async () => {
      const res = await partnerService.getAssignedBookings();
      return res.data.bookings;
    },
  });
};
