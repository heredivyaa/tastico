import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service";
import { toast } from "react-toastify";

export const useTogglePartnerApproval = (profileId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => adminService.togglePartnerApproval(profileId),

    onSuccess: (res) => {
      toast.success(res.data.message || "Partner status updated");

      // Update cache instantly
      queryClient.setQueryData(
        ["admin-partner-details", profileId],
        (old: any) => ({
          ...old,
          isPartnerApproved: res.data.isPartnerApproved,
        })
      );
    },

    onError: () => {
      toast.error("Failed to update partner status");
    },
  });
};
