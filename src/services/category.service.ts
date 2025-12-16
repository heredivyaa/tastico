import api from "@/lib/api";

export const categoryService = {
  async list() {
    return await api.get("/admin/dashboard/menu/category/list");
  },

  async get(id: string) {
    return await api.get(`/admin/dashboard/menu/category/get/${id}`);
  },

  async add(data: any) {
    return await api.post("/admin/dashboard/menu/category/add", data);
  },

  async update(id: string, data: any) {
    return await api.put(`/admin/dashboard/menu/category/update/${id}`, data);
  }
};
