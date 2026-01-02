import { useQuery } from "@tanstack/react-query";
import { categoryService } from "@/services/category.service";

export function useCategoryList() {
  return useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const res = await categoryService.list();
      return res.data.categories ?? [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
