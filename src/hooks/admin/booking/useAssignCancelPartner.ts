import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { ServiceCategory } from "@/generated/prisma/enums";

type CancelPartnerPayload = {
  bookingId: string;
  partnerId: string;
  serviceCategory: ServiceCategory;
};

export const useAssignCancelPartner = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      partnerId,
      serviceCategory,
    }: CancelPartnerPayload) => {
      const res = await api.post(
        `/admin/dashboard/booking/${bookingId}/assign-cancel-partner`,
        {
          partnerId,
          serviceCategory,
        }
      );
      return res.data;
    },

    // ✅ Refresh booking list + details after cancel
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
      queryClient.invalidateQueries({
        queryKey: ["admin-booking", variables.bookingId],
      });
    },
  });
};
