// src/services/menu.service.ts
import api from "@/lib/api";

export const menuService = {
  // List menu items (PUBLIC for booking flow)
  async list() {
    const res = await api.get("/services/menus/list");
    return res.data; // { menus: [...] }
  },

  // Get single menu item (PUBLIC)
  async get(id: string) {
    const res = await api.get(`/services/menus/${id}`);
    return res.data; // { menu }
  },

  // ---------- ADMIN ONLY ----------

  async add(data: any) {
    const res = await api.post("/admin/dashboard/menu/item/add", data);
    return res.data;
  },

  async update(id: string, data: any) {
    const res = await api.put(
      `/admin/dashboard/menu/item/update/${id}`,
      data
    );
    return res.data;
  },

  async getCategories() {
    const res = await api.get("/admin/dashboard/menu/category/list");
    return res.data;
  },

  async getCuisines() {
    const res = await api.get("/admin/dashboard/menu/cuisine/list");
    return res.data;
  },
};
