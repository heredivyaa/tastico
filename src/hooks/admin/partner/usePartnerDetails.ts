import { useQuery } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service";

export const usePartnerDetails = (profileId: string) => {
  return useQuery({
    queryKey: ["admin-partner-details", profileId],
    queryFn: async () => {
      const res = await adminService.getPartnerDetails(profileId);
      return res.data?.partner ?? res.data;
    },
    enabled: !!profileId,
  });
};
