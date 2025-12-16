import api from "@/lib/api";

export const eventService = {
  // 🔹 LIST ALL EVENTS
  async list() {
    const res = await api.get("/admin/dashboard/event/list");
    return res
  },

  // 🔹 GET SINGLE EVENT
  async get(id: string) {
    const res = await api.get(`/admin/dashboard/event/get/${id}`);
    return res;
  },

  // 🔹 ADD EVENT
  async add(data: any) {
    const res = await api.post("/admin/dashboard/event/add", data);
    return res;
  },

  // 🔹 UPDATE EVENT
  async update(id: string, data: any) {
    const res = await api.put(`/admin/dashboard/event/update/${id}`, data);
    return res;
  }
};
