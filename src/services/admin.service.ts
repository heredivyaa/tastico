import api from "@/lib/api";

export const adminService = {
  // ===============================
  // DASHBOARD
  // ===============================
  async getStats() {
    const res = await api.get("/admin/dashboard/stats");
    return res;
  },

  // ===============================
  // PARTNER MANAGEMENT
  // ===============================
  async getPendingPartners() {
    const res = await api.get("/admin/dashboard/partner/pending");
    return res;
  },

  async getApprovedPartners() {
    const res = await api.get("/admin/dashboard/partner/approved");
    return res;
  },

  async getAllPartners() {
    const res = await api.get("/admin/dashboard/partner/list");
    return res;
  },

  async getPartnerDetails(profileId: string) {
    const res = await api.get(`/admin/dashboard/partner/${profileId}`);
    return res;
  },

  async approvePartner(profileId: string) {
    const res = await api.put(
      `/admin/dashboard/partner/${profileId}/approve`
    );
    return res;
  },

  // TOGGLE APPROVE / REVOKE
  async togglePartnerApproval(profileId: string) {
    return api.patch(
      `/admin/dashboard/partner/${profileId}/toggle-approve`
    );
  },


  async rejectPartner(profileId: string, reason: string) {
    const res = await api.post(
      `/admin/dashboard/partner/${profileId}/reject`,
      { reason }
    );
    return res;
  },

    // ===============================
    // BOOKINGS
    // ===============================
    async listBookings() {
  const res = await api.get("/admin/dashboard/booking/list");
  return res;
},

  async assignPartner(bookingId: string, data: any) {
  const res = await api.put(
    `/admin/dashboard/booking/assign-partner/${bookingId}`,
    data
  );
  return res;
},
};
