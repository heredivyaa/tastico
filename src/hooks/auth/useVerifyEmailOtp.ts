import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";

interface VerifyEmailOtpPayload {
  email: string;
  otp: string;
}

export function useVerifyEmailOtp() {
  return useMutation({
    mutationFn: (data: VerifyEmailOtpPayload) =>
      authService.verifyEmailOTP(data),
  });
}
