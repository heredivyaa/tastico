import { useMutation } from "@tanstack/react-query";
import { bookingService } from "@/services/booking.service";

export function useCreateBooking() {
  return useMutation({
    mutationFn: bookingService.create,
  });
}
