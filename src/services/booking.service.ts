import api from "@/lib/api";

export const bookingService = {
  // -------------------------
  // CREATE BOOKING
  // -------------------------
  async create(payload: any) {
    const res = await api.post("/api/bookings/create", payload);
    return res.data;
  },

  // -------------------------
  // CUSTOMER BOOKINGS
  // -------------------------
  async myBookings() {
    const res = await api.get("/api/users/booking/my-bookings");
    return res.data;
  },

  // -------------------------
  // ADD RATING
  // -------------------------
  async addRating(data: any) {
    const res = await api.post("/api/users/booking/rating", data);
    return res.data;
  },

  // -------------------------
  // GET BOOKING OTP
  // -------------------------
  async getOtp(bookingId: string) {
    const res = await api.get(
      `/api/users/booking/otp/get/${bookingId}`
    );
    return res.data;
  },
};
