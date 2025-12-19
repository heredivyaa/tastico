// src/hooks/auth/useRegister.ts
import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";

/* ================= TYPES ================= */

export interface RegisterPayload {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  action?: "VERIFY_EMAIL" | "LOGIN";
  redirect?: string;
  data?: {
    userId?: string;
  };
}

/* ================= HOOK ================= */

export function useRegister() {
  return useMutation<RegisterResponse, Error, RegisterPayload>({
    mutationFn: async (payload) => {
      // ⬇️ Tell TypeScript exactly what backend returns
      const data = await authService.register(payload);
      return data as RegisterResponse;
    },
  });
}
