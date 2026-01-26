import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service";
import { toast } from "react-toastify";

export const useTogglePartnerApproval = (profileId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => adminService.togglePartnerApproval(profileId),

    onSuccess: () => {
      toast.success("Partner status updated");

      // 🔥 Force refetch of details
      queryClient.invalidateQueries({
        queryKey: ["admin-partner-details", profileId],
      });

      // 🔥 Update list page too
      queryClient.invalidateQueries({
        queryKey: ["admin", "partners"],
      });
    },

    onError: () => {
      toast.error("Failed to update partner status");
    },
  });
};
