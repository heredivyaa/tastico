import { useQuery } from "@tanstack/react-query";
import { menuService } from "@/services/menu.service";
import { MenuItem } from "@/types/menu";

interface MenuResponse {
  menu: MenuItem;
}

export function useMenuById(id: string | null) {
  return useQuery<MenuResponse>({
    queryKey: ["menus", id],
    queryFn: () => menuService.get(id!),
    enabled: !!id, // important
  });
}
