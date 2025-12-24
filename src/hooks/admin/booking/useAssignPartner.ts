import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

export const useAssignPartner = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      partnerId,
    }: {
      bookingId: string;
      partnerId: string;
    }) => {
      const res = await api.post(
        `/admin/dashboard/booking/assign-partner/${bookingId}`,
        { partnerId }
      );
      return res.data;
    },

    // ✅ auto refresh booking list + details after assignment
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
      queryClient.invalidateQueries({
        queryKey: ["admin-booking", variables.bookingId],
      });
    },
  });
};
