import api from "@/lib/api";

export const couponService = {
  async list() {
    return await api.get("/admin/coupons/list");
  },

  async create(data: any) {
    return await api.post("/admin/coupons/create", data);
  },

  async update(id: string, data: any) {
    return await api.put(`/admin/coupons/update/${id}`, data);
  }
};
