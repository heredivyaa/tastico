import { useMutation } from "@tanstack/react-query";
import api from "@/lib/api";

interface CreateBookingResponse {
  bookingId: string;
}

export const useCreateBooking = () => {
  return useMutation<CreateBookingResponse, Error, any>({
    mutationFn: async (payload) => {
      const res = await api.post("users/booking/create", payload);
      return res.data; // ✅ IMPORTANT
    },
  });
};
