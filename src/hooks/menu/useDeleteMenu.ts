import { useMutation, useQueryClient } from "@tanstack/react-query";
import { menuService } from "@/services/menu.service";

export function useDeleteMenu() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => menuService.get(id),  // i have to correct it

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menus"] });
    },
  });
}
