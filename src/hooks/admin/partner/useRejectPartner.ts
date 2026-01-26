import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service";
import { toast } from "react-toastify";


export const useRejectPartner = (partnerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (reason: string) =>
      adminService.rejectPartner(partnerId, reason),

    onSuccess: () => {
      toast.success("Partner registration rejected");

      queryClient.invalidateQueries({
        queryKey: ["admin-partner-details", partnerId],
      });

      queryClient.invalidateQueries({
        queryKey: ["admin", "partners"],
      });
    },
  });
};
