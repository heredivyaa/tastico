import api from "@/lib/api";

export const partnerService = {
  // ===============================
  // DASHBOARD
  // ===============================
  async getAssignedBookings() {
    const res = await api.get("/partner/bookings/assigned");
    return res;
  },

  async getEarnings(months = 6) {
    const res = await api.get(
      `/partner/dashboard/earnings?months=${months}`
    );
    return res;
  },

  async getMonthlyJobs(year = new Date().getFullYear()) {
    const res = await api.get(
      `/partner/dashboard/monthly-jobs?year=${year}`
    );
    return res;
  },

  // ===============================
  // NOTIFICATIONS
  // ===============================
  async getNotifications() {
    const res = await api.get("/partner/notifications/list");
    return res;
  },

  async markNotificationRead(id: string) {
    const res = await api.put(
      `/partner/notifications/read/${id}`
    );
    return res;
  },

  // ===============================
  // BOOKINGS
  // ===============================
  async getBookingDetails(id: string) {
    const res = await api.get(
      `/partner/bookings/details/${id}`
    );
    return res;
  },

  async verifyOtp(bookingId: string, data: { otp: string }) {
    const res = await api.post(
      `/partner/bookings/otp/verify/${bookingId}`,
      data
    );
    return res;
  },

  async updateBookingStatus(
    bookingId: string,
    data: { status: string }
  ) {
    const res = await api.put(
      `/partner/bookings/update-status/${bookingId}`,
      data
    );
    return res;
  },

  async completeBooking(
    bookingId: string,
    data?: { notes?: string }
  ) {
    const res = await api.post(
      `/partner/bookings/complete/${bookingId}`,
      data
    );
    return res;
  },

  // ===============================
  // MENU (PARTNER)
  // ===============================
  async listMenuItems() {
    const res = await api.get("/partner/menu/items");
    return res;
  },

  async addMenuItem(data: any) {
    const res = await api.post("/partner/menu/add", data);
    return res;
  },

  // ===============================
  // PARTNER PROFILE ✅ (NEW)
  // ===============================
  async getProfile() {
    const res = await api.get("/partner/profile/get");
    return res;
  },

  async updateProfile(data: any) {
    const res = await api.put("/partner/profile/update", data);
    return res;
  },
};
  