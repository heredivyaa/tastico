import { useQuery } from "@tanstack/react-query";
import { adminService } from "@/services/admin.service";

export const ADMIN_PARTNERS_QUERY_KEY = ["admin", "partners"];

export const useAdminPartners = () => {
  return useQuery({
    queryKey: ADMIN_PARTNERS_QUERY_KEY,
    queryFn: async () => {
      const res: any = await adminService.getAllPartners();
      return res?.partners ?? [];
    },
  });
};
