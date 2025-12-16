import api from "@/lib/api";

export const bookingService = {
  async create(data: any) {
    return await api.post("/users/booking/create", data);
  },

  async myBookings() {
    return await api.get("/users/booking/my-bookings");
  },

  async addRating(data: any) {
    return await api.post("/users/booking/rating", data);
  },

  async getOtp(bookingId: string) {
    return await api.get(`/users/booking/otp/get/${bookingId}`);
  },
};
