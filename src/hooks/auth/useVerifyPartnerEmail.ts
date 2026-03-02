import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";

export function useVerifyPartnerEmail() {
    return useMutation({
        mutationFn: (data: { email: string; otp: string }) => authService.verifyEmailOTP(data),
    });
}
