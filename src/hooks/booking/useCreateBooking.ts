import { useMutation } from "@tanstack/react-query";
import axios from "@/lib/api";

interface CreateBookingResponse {
  bookingId: string;
}

export const useCreateBooking = () => {
  return useMutation<CreateBookingResponse, Error, any>({
    mutationFn: async (payload) => {
      const res = await axios.post("/bookings/create", payload);
      return res.data; // ✅ IMPORTANT
    },
  });
};
