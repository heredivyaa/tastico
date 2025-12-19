import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cityService } from "@/services/city.service";

export function useAddCity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cityService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cities"] });
    },
  });
}
