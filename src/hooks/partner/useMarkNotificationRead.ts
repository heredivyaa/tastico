import { useMutation, useQueryClient } from "@tanstack/react-query";
import { partnerService } from "@/services/partner.service";

export const useMarkNotificationRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await partnerService.markNotificationRead(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["partner-notifications"],
      });
    },
  });
};
