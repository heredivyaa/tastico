import { useMutation, useQueryClient } from "@tanstack/react-query";
import { menuService } from "@/services/menu.service";

export function useAddMenu() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: menuService.add,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menus"] });
    },
  });
}
