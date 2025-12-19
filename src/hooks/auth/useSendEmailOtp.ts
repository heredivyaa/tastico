import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";

interface SendEmailOtpPayload {
  email: string;
}

export function useSendEmailOtp() {
  return useMutation({
    mutationFn: (data: SendEmailOtpPayload) =>
      authService.sendEmailOTP(data),
  });
}
