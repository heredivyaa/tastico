// src/hooks/useMenus.ts
import { useQuery } from "@tanstack/react-query";
import { menuService } from "@/services/menu.service";
import { MenuItem } from "@/types/menu";


interface MenuListResponse {
  menus: MenuItem[];
}

export function useMenus() {
  return useQuery<MenuListResponse>({
    queryKey: ["menus"],
    queryFn: menuService.list,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
