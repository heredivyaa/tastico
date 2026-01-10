import { useMutation } from "@tanstack/react-query";
import api from "@/lib/api";

type ResetPasswordPayload = {
  email: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
};

export default function useForgetPasswordReset() {
  return useMutation({
    mutationKey: ["forget-password", "reset-password"],
    mutationFn: async (payload: ResetPasswordPayload) => {
      const res = await api.post(
        "/auth/forget-password/reset-password",
        payload
      );
      return res.data;
    },
  });
}
