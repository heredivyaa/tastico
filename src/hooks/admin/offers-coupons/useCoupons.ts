import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { toast } from "react-toastify";

export type Coupon = {
  id: string;
  code: string;
  discountType: string;
  discountValue: number;
  minAmount?: number;
  startDate: string;
  endDate: string;
  active: boolean;
  city?: { name: string };
  serviceCategory?: string;
};

// ---------------- FETCH COUPONS ----------------
export const useCoupons = () => {
  return useQuery({
    queryKey: ["admin-coupons"],
    queryFn: async () => {
      const res = await api.get("/admin/dashboard/offers-coupons/coupons");
      return res.data.coupons || [];
    },
  });
};

// ---------------- TOGGLE STATUS ----------------
export const useToggleCouponStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      active,
    }: {
      id: string;
      active: boolean;
    }) => {
      await api.patch(
        `/admin/dashboard/offers-coupons/coupons/${id}/status`,
        { active: !active }
      );
    },
    onSuccess: () => {
      toast.success("Coupon status updated");
      queryClient.invalidateQueries({ queryKey: ["admin-coupons"] });
    },
    onError: () => {
      toast.error("Failed to update status");
    },
  });
};
