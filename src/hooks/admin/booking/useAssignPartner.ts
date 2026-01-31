import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { ServiceCategory } from "@/generated/prisma/enums";

type AssignPartnerPayload = {
  bookingId: string;
  partnerId: string;
  serviceCategory: ServiceCategory;
};

export const useAssignPartner = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      partnerId,
      serviceCategory,
    }: AssignPartnerPayload) => {
      const res = await api.post(
        `/admin/dashboard/booking/${bookingId}/assign-partner`,
        {
          partnerId,
          serviceCategory, // ✅ IMPORTANT
        }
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
