import { useQuery } from "@tanstack/react-query";
import { partnerService } from "@/services/partner.service";

export const usePartnerNotifications = () => {
  return useQuery({
    queryKey: ["partner-notifications"],
    queryFn: async () => {
      const res = await partnerService.getNotifications();
      return res.data.notifications;
    },
  });
};
