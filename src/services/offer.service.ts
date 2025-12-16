import api from "@/lib/api";

export const offerService = {
  async list() {
    return await api.get("/admin/dashboard/offers/list");
  },

  async create(data: any) {
    return await api.post("/admin/dashboard/offers/create", data);
  },

  async update(id: string, data: any) {
    return await api.put(`/admin/dashboard/offers/update/${id}`, data);
  }
};
