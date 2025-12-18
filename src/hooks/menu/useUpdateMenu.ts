import { useMutation, useQueryClient } from "@tanstack/react-query";
import { menuService } from "@/services/menu.service";

interface UpdateMenuPayload {
  id: string;
  data: any;
}

export function useUpdateMenu() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateMenuPayload) =>
      menuService.update(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["menus"] });
      queryClient.invalidateQueries({
        queryKey: ["menus", variables.id],
      });
    },
  });
}
