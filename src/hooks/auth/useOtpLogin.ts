import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";

interface OtpLoginPayload {
  email?: string;
  phone?: string;
  otp: string;
}

export function useOtpLogin() {
  return useMutation({
    mutationFn: (data: OtpLoginPayload) =>
      authService.otpLogin(data),
  });
}
