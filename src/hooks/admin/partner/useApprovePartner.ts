import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service";
import { toast } from "react-toastify";

export const useApprovePartner = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => adminService.approvePartner(id),

    onSuccess: (_, id) => {
      toast.success("Partner registration approved");

      // 🔥 detail page update
      queryClient.invalidateQueries({
        queryKey: ["admin-partner-details", id],
      });

      // 🔥 list page update
      queryClient.invalidateQueries({
        queryKey: ["admin", "partners"],
      });
    },

    onError: () => {
      toast.error("Approval failed");
    },
  });
};
