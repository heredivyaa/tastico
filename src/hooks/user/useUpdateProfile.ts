import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userService } from "@/services/user.service";

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: FormData) => userService.updateProfile(data),

    onSuccess: () => {
      // ✅ MUST MATCH useUserProfile queryKey
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });
}
