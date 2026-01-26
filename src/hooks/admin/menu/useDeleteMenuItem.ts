import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import api from "@/lib/api";

export const useDeleteMenuItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await api.delete(
        `/admin/dashboard/menu/item/delete/${id}`
      );
      return data;
    },

    onSuccess: (data) => {
      toast.success(data?.message || "Menu item deleted");

      // 🔥 refresh menu list
      queryClient.invalidateQueries({
        queryKey: ["menus"],
      });
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to delete menu item"
      );
    },
  });
};
