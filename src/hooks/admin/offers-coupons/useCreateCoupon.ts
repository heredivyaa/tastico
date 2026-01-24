import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { toast } from "react-toastify";

type CreateCouponPayload = {
  code: string;
  description?: string;
  discountType: "PERCENTAGE" | "FLAT";
  discountValue: number;
  minAmount?: number | null;
  maxUsagePerUser?: number | null;
  expiryDate: string;
};

export const useCreateCoupon = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateCouponPayload) => {
      const res = await api.post("/admin/dashboard/offers-coupons/coupons", payload);
      return res.data;
    },

    onSuccess: () => {
      toast.success("Coupon created successfully");

      // refresh coupons list if user goes back
      queryClient.invalidateQueries({
        queryKey: ["admin-coupons"],
      });
    },

    onError: (err: any) => {
      toast.error(
        err?.response?.data?.message || "Failed to create coupon"
      );
    },
  });
};
