import api from "@/lib/api";

export const bookingService = {
  // -------------------------
  // CREATE BOOKING
  // -------------------------
  async create(payload: any) {
    const res = await api.post(
      "/bookings/create",
      payload
    );

    // ✅ RETURN ONLY DATA
    return res;
  },

  // -------------------------
  // CUSTOMER BOOKINGS
  // -------------------------
  async myBookings() {
    const res = await api.get("/users/booking/my-bookings");
    return res;
  },

  // -------------------------
  // ADD RATING
  // -------------------------
  async addRating(data: any) {
    const res = await api.post("/users/booking/rating", data);
    return res;
  },

  // -------------------------
  // GET BOOKING OTP
  // -------------------------
  async getOtp(bookingId: string) {
    const res = await api.get(
      `/users/booking/otp/get/${bookingId}`
    );
    return res;
  },
};
