import api from "@/lib/api";

export const cityService = {
  async list() {
    const res = await api.get("/admin/dashboard/city/list");
    return res.data; // { cities: [...] }
  },

  async get(id: string) {
    const res = await api.get(`/admin/dashboard/city/get/${id}`);
    return res.data; // { city }
  },

  async create(data: any) {
    const res = await api.post("/admin/dashboard/city/add", data);
    return res.data;
  },

  async update(id: string, data: any) {
    const res = await api.put(`/admin/dashboard/city/update/${id}`, data);
    return res.data;
  },

  async remove(id: string) {
    const res = await api.delete(`/admin/dashboard/city/delete/${id}`);
    return res.data;
  },
};
