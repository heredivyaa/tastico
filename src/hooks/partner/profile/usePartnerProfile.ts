import { useQuery } from "@tanstack/react-query";
import { partnerService } from "@/services/partner.service";



export const usePartnerProfile = () => {
  return useQuery({
    queryKey: ["partner-profile"],
    queryFn: async () => {
      const res = await partnerService.getProfile();
      return res.data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
