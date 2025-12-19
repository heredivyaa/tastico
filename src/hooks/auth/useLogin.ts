import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";

interface LoginPayload {
  email: string;
  password: string;
}

export function useLogin() {
  return useMutation({
    mutationFn: (data: LoginPayload) =>
      authService.login(data),
  });
}
