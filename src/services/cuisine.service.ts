import api from "@/lib/api";

export const cuisineService = {
  async list() {
    return await api.get("/admin/dashboard/menu/cuisine/list");
  },

  async get(id: string) {
    return await api.get(`/admin/dashboard/menu/cuisine/get/${id}`);
  },

  async add(data: any) {
    return await api.post("/admin/dashboard/menu/cuisine/add", data);
  },

  async update(id: string, data: any) {
    return await api.put(`/admin/dashboard/menu/cuisine/update/${id}`, data);
  }
};
