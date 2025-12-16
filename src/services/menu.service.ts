import api from "@/lib/api";

export const menuService = {
  // List menu items
  async list() {
    return await api.get("/admin/dashboard/menu/item/list");
  },

  // Get single menu item
  async get(id: string) {
    return await api.get(`/admin/dashboard/menu/item/get/${id}`);
  },

  // Alias for clarity (fixes error)
  async getItem(id: string) {
    return await api.get(`/admin/dashboard/menu/item/get/${id}`);
  },

  // Add item
  async add(data: any) {
    return await api.post("/admin/dashboard/menu/item/add", data);
  },

  // Update item
  async update(id: string, data: any) {
    return await api.put(`/admin/dashboard/menu/item/update/${id}`, data);
  },

  // List categories
  async getCategories() {
    return await api.get("/admin/dashboard/menu/category/list");
  },

  // List cuisines
  async getCuisines() {
    return await api.get("/admin/dashboard/menu/cuisine/list");
  }
};
