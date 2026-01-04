import { useQuery } from "@tanstack/react-query";
import { cuisineService } from "@/services/cuisine.service";
import { categoryService } from "@/services/category.service";

export const useMenuCategories = () => {
  return useQuery({
      queryKey: ["admin-categories"],
      queryFn: async () => {
        const res = await categoryService.list();
        return res.data.categories ?? [];
      },
      staleTime: 1000 * 60 * 5, // 5 minutes
    });
};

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
