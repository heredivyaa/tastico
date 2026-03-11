import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { toast } from "react-toastify";

interface UpdateItemsPayload {
  items: { menuItemId: string; quantity: number }[];
}

export const useUpdateBookingItems = (bookingId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: UpdateItemsPayload) => {
      const res = await api.patch(
        `/admin/dashboard/booking/${bookingId}/items`,
        payload
      );
      return res.data;
    },

    onSuccess: () => {
      toast.success("Booking menu items updated successfully!");
      // Refresh the booking details
      queryClient.invalidateQueries({ queryKey: ["admin-booking", bookingId] });
    },

    onError: (err: any) => {
      const message =
        err?.response?.data?.message ?? "Failed to update menu items.";
      toast.error(message);
    },
  });
};
