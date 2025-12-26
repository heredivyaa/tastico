import { useQuery } from "@tanstack/react-query";
import { partnerService } from "@/services/partner.service";

export const usePartnerEarnings = (months = 6) => {
  return useQuery({
    queryKey: ["partner-earnings", months],
    queryFn: async () => {
      const res = await partnerService.getEarnings(months);
      return res.data.bookings;
    },
  });
};
