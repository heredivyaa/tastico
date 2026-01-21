import { useQuery, useMutation } from "@tanstack/react-query";
import { menuService } from "@/services/menu.service";
import { cuisineService } from "@/services/cuisine.service";

/* ================= GET MENU ITEM ================= */

export const useMenuItem = (id: string) => {
  return useQuery({
    queryKey: ["menu-item", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await menuService.get(id);
      return res.item;
    },
  });
};

/* ================= GET CATEGORIES ================= */

export const useMenuCategories = () => {
  return useQuery({
    queryKey: ["menu-categories"],
    queryFn: async () => {
      const res = await menuService.getCategories();
      return res.data.categories;
    },
  });
};

/* ================= GET CUISINES ================= */

export const useMenuCuisines = () => {
  return useQuery({
      queryKey: ["admin-cuisines"],
      queryFn: async () => {
        const res = await cuisineService.list();
        return res.data.cuisines ?? [];
      },
      staleTime: 1000 * 60 * 5, // 5 minutes
    });
};


/* ================= UPDATE MENU ================= */

export const useUpdateMenuItem = () => {
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) => {
      return menuService.update(id, data);
    },
  });
};
