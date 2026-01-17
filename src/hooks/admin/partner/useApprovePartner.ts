import { useMutation } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service";
import { toast } from "react-toastify";

export const useApprovePartner = () => {
  return useMutation({
    mutationFn: (id: string) => adminService.approvePartner(id),

    onSuccess: () => {
      toast.success("Partner registration approved");
    },

    onError: () => {
      toast.error("Approval failed");
    },
  });
};
