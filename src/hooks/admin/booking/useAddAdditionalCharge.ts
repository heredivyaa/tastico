import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { toast } from "react-toastify";

interface AddChargePayload {
    label: string;
    amount: number;
}

export const useAddAdditionalCharge = (bookingId: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: AddChargePayload) => {
            const res = await api.patch(
                `/admin/dashboard/booking/${bookingId}/additional-charges`,
                payload
            );
            return res.data;
        },

        onSuccess: () => {
            toast.success("Additional charge added successfully!");
            // Refresh the booking details so BillBreakdown re-renders
            queryClient.invalidateQueries({ queryKey: ["admin-booking", bookingId] });
        },

        onError: (err: any) => {
            const message =
                err?.response?.data?.message ?? "Failed to add additional charge.";
            toast.error(message);
        },
    });
};
