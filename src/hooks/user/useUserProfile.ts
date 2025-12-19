import { useQuery } from "@tanstack/react-query";
import { userService } from "@/services/user.service";
import { User } from "@/types/user";

export function useUserProfile() {
  return useQuery<User>({
    queryKey: ["user"],
    queryFn: async () => {
      const res = await userService.getProfile();
      return res.user; // ✅ important
    },
  });
}
