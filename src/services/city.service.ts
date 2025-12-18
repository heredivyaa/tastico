import api from "@/lib/api";

export const cityService = {
  async list() {
    const res=await api.get("/admin/dashboard/city/list"); 
    return res.data; 
  },

  async create(data: any) {
    return await api.post("/admin/dashboard/city/add", data);
  },

  async get(id: string) {
    return await api.get(`/admin/dashboard/city/get/${id}`); 
  },

  async update(id: string, data: any) {
    return await api.put(`/admin/dashboard/city/update/${id}`, data);
  }
};
