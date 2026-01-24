import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { toast } from "react-toastify";

// Fetch single coupon
export const useCoupon = (id: string) => {
  return useQuery({
    queryKey: ["admin-coupon", id],
    queryFn: async () => {
      const res = await api.get(
        `/admin/dashboard/offers-coupons/coupons/${id}`
      );
      return res.data.coupon;
    },
    enabled: !!id,
  });
};

// Update coupon
export const useUpdateCoupon = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: any) => {
      await api.put(`/admin/dashboard/offers-coupons/coupons/${id}`, payload);
    },
    onSuccess: () => {
      toast.success("Coupon updated successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-coupons"] });
      queryClient.invalidateQueries({ queryKey: ["admin-coupon", id] });
    },
    onError: () => {
      toast.error("Failed to update coupon");
    },
  });
};
