import api from "@/lib/api";

export const ratingService = {
  /** -------------------------------
   * CUSTOMER → Give Rating + Review
   --------------------------------*/
  async addRating(data: {
    bookingId: string;
    rating: number;
    reviewText?: string;
    menuItemId?: string;
    partnerId?: string;
    staffId?: string;
  }) {
    return await api.post("/users/booking/rating", data);
  },

  /** -------------------------------
   * GET MENU ITEM RATINGS (public/user)
   --------------------------------*/
  async getMenuItemRatings(menuItemId: string) {
    return await api.get(`/services/menus/${menuItemId}/ratings`);
  },

  /** -------------------------------
   * GET PARTNER RATINGS (public/user)
   --------------------------------*/
  async getPartnerRatings(partnerId: string) {
    return await api.get(`/services/partner/${partnerId}/ratings`);
  },

  /** -------------------------------
   * GET STAFF RATINGS (optional)
   --------------------------------*/
  async getStaffRatings(staffId: string) {
    return await api.get(`/partner/staff/${staffId}/ratings`);
  },

  /** -------------------------------
   * ADMIN → All Ratings
   --------------------------------*/
  async listAll() {
    return await api.get("/admin/dashboard/rating/list");
  }
};
