import { useQuery, useMutation } from "@tanstack/react-query";
import api from "@/lib/api";

// ------------------ LIST ALL BOOKINGS ------------------
export const usePartnerBookings = () =>
  useQuery({
    queryKey: ["partner-bookings"],
    queryFn: async () => {
      const res = await api.get("/partner/booking");
      return res.data;
    },
  });

// ------------------ ASSIGNED BOOKINGS ------------------
export const useAssignedBookings = () =>
  useQuery({
    queryKey: ["partner-assigned-bookings"],
    queryFn: async () => {
      const res = await api.get("/partner/booking/assigned");
      return res.data;
    },
  });

// ------------------ BOOKING DETAILS ------------------
export const usePartnerBookingDetails = (id: string) =>
  useQuery({
    queryKey: ["partner-booking-details", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await api.get(`/partner/booking/details/${id}`);
      return res.data;
    },
  });

// ------------------ ACCEPT BOOKING ------------------
export const useAcceptBooking = () =>
  useMutation({
    mutationFn: async (id: string) =>
      api.put(`/partner/booking/accept/${id}`),
  });

// ------------------ VERIFY ARRIVAL OTP ------------------
export const useVerifyArrivalOtp = () =>
  useMutation({
    mutationFn: async ({
      bookingId,
      otp,
    }: {
      bookingId: string;
      otp: string;
    }) => api.post(`/partner/booking/reach-otp/${bookingId}`, { otp }),
  });

// ------------------ VERIFY COMPLETION OTP ------------------
export const useVerifyCompletionOtp = () =>
  useMutation({
    mutationFn: async ({
      bookingId,
      otp,
    }: {
      bookingId: string;
      otp: string;
    }) => api.post(`/partner/booking/complete-otp/${bookingId}`, { otp }),
  });

// ------------------ COMPLETE BOOKING ------------------
export const useCompleteBooking = () =>
  useMutation({
    mutationFn: async (id: string) =>
      api.put(`/partner/booking/complete/${id}`),
  });
