import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import api from "@/lib/api";

/* ======================================================
   LIST ALL PARTNER BOOKINGS
====================================================== */
export const usePartnerBookings = () =>
  useQuery({
    queryKey: ["partner-bookings"],
    queryFn: async () => {
      const res = await api.get("/partner/booking");
      return res.data;
    },
  });

/* ======================================================
   ASSIGNED BOOKINGS
====================================================== */
export const useAssignedBookings = () =>
  useQuery({
    queryKey: ["partner-assigned-bookings"],
    queryFn: async () => {
      const res = await api.get("/partner/booking/assigned");
      return res.data;
    },
  });

/* ======================================================
   BOOKING DETAILS
====================================================== */
export const usePartnerBookingDetails = (id: string) =>
  useQuery({
    queryKey: ["partner-booking-details", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await api.get(`/partner/booking/details/${id}`);
      return res.data;
    },
  });

/* ======================================================
   ACCEPT BOOKING
====================================================== */
export const useAcceptBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) =>
      api.put(`/partner/booking/accept/${id}`),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["partner-assigned-bookings"],
      });

      queryClient.invalidateQueries({
        queryKey: ["partner-booking-details", id],
      });

      queryClient.invalidateQueries({
        queryKey: ["partner-bookings"],
      });
    },
  });
};

/* ======================================================
   VERIFY ARRIVAL OTP
====================================================== */
export const useVerifyArrivalOtp = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      otp,
    }: {
      bookingId: string;
      otp: string;
    }) =>
      api.post(`/partner/booking/reach-otp/${bookingId}`, { otp }),

    onSuccess: (_, { bookingId }) => {
      queryClient.invalidateQueries({
        queryKey: ["partner-assigned-bookings"],
      });

      queryClient.invalidateQueries({
        queryKey: ["partner-booking-details", bookingId],
      });
    },
  });
};

/* ======================================================
   VERIFY COMPLETION OTP
====================================================== */
export const useVerifyCompletionOtp = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      otp,
    }: {
      bookingId: string;
      otp: string;
    }) =>
      api.post(`/partner/booking/complete-otp/${bookingId}`, { otp }),

    onSuccess: (_, { bookingId }) => {
      queryClient.invalidateQueries({
        queryKey: ["partner-assigned-bookings"],
      });

      queryClient.invalidateQueries({
        queryKey: ["partner-booking-details", bookingId],
      });
    },
  });
};

/* ======================================================
   COMPLETE BOOKING
====================================================== */
export const useCompleteBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) =>
      api.put(`/partner/booking/complete/${id}`),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["partner-assigned-bookings"],
      });

      queryClient.invalidateQueries({
        queryKey: ["partner-booking-details", id],
      });

      queryClient.invalidateQueries({
        queryKey: ["partner-bookings"],
      });
    },
  });
};
