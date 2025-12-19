import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cityService } from "@/services/city.service";

export function useUpdateCity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      cityService.update(id, data),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["cities"] });
      queryClient.invalidateQueries({
        queryKey: ["city", variables.id],
      });
    },
  });
}
