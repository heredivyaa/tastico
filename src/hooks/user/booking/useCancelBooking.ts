import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

export const useCancelBooking = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (bookingId: string) => {
            const res = await api.patch(`/users/booking/my/${bookingId}`);
            return res.data;
        },
        onSuccess: (_, bookingId) => {
            // Invalidate queries to refresh the UI
            queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
            queryClient.invalidateQueries({ queryKey: ["my-booking-details", bookingId] });
        },
    });
};
