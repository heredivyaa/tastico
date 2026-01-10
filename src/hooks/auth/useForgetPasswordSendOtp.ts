import { useMutation } from "@tanstack/react-query";
import api from "@/lib/api";

type SendOtpPayload = {
  identifier: string;
};

export default function useForgetPasswordSendOtp() {
  return useMutation({
    mutationKey: ["forget-password", "send-otp"],
    mutationFn: async ({ identifier }: SendOtpPayload) => {
      const res = await api.post(
        `/auth/forget-password/send-otp?identifier=${encodeURIComponent(
          identifier
        )}`
      );
      return res.data;
    },
  });
}
