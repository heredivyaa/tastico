import { useQuery } from "@tanstack/react-query";
import { menuService } from "@/services/menu.service";

interface Category {
  id: string;
  name: string;
}

interface CategoryResponse {
  categories: Category[];
}

export function useCategories() {
  return useQuery<CategoryResponse>({
    queryKey: ["categories"],
    queryFn: menuService.getCategories,
    staleTime: 1000 * 60 * 10,
  });
}
