import api from "@/lib/api";

export const servicesService = {
  // ===============================
  // SERVICES (MENUS + PARTNERS)
  // ===============================
  async list(params?: {
    cityId?: string;
    serviceCategory?: string;
    menuCategoryId?: string;
  }) {
    return api.get("/services/list", { params });
  },

  // ===============================
  // MENUS (PUBLIC)
  // ===============================
  async listMenus(params?: {
    menuCategoryId?: string;
  }) {
    return api.get("/services/menus/list", { params });
  },

  async getMenuById(id: string) {
    return api.get(`/services/menus/${id}`);
  },

  // ===============================
  // PARTNERS (PUBLIC)
  // ===============================
  async listPartners(params?: {
    cityId?: string;
    serviceCategory?: string;
  }) {
    return api.get("/services/partner/list", { params });
  },

  async getPartnerById(id: string) {
    return api.get(`/services/partner/${id}`);
  },

  // ===============================
  // CITIES (PUBLIC)
  // ===============================
  async listCities() {
    return api.get("/services/city/list");
  },
};
