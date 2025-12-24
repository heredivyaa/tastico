import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

export const useReassignPartner = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      newPartnerId,
    }: {
      bookingId: string;
      newPartnerId: string;
    }) => {
      const res = await api.post(
        `/admin/dashboard/booking/reassign-partner/${bookingId}`,
        { newPartnerId }
      );
      return res.data;
    },

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
      queryClient.invalidateQueries({
        queryKey: ["admin-booking", variables.bookingId],
      });
    },
  });
};
