// src/services/auth.service.ts
import api from "@/lib/api";
import type {
  RegisterPayload,
  RegisterResponse,
} from "@/hooks/auth/useRegister";

export const authService = {
  /* ================= REGISTER ================= */
  async register(data: RegisterPayload): Promise<RegisterResponse> {
    // api.post already returns response.data due to interceptor
    return api.post("/auth/register", data);
  },

  /* ================= LOGIN ================= */
  async login(data: {
    identifier: string;
    password: string;
  }) {
    return api.post("/auth/login", data);
  },

  /* ================= OTP LOGIN ================= */
  async otpLogin(data: {
    email?: string;
    phone?: string;
    otp: string;
  }) {
    return api.post("/auth/otp-login", data);
  },

  /* ================= SEND EMAIL OTP ================= */
  async sendEmailOTP(data: { email: string }) {
    return api.post("/auth/send-verification-otp", data);
  },

  /* ================= VERIFY EMAIL OTP ================= */
  async verifyEmailOTP(data: {
    email: string;
    otp: string;
  }) {
    return api.post("/auth/verify-email", data);
  },

  /* ================= REGISTER PARTNER (UNIFIED) ================= */
  async registerPartner(formData: FormData) {
    return api.post("/auth/register-partner", formData);
  },

  /* ================= LOGOUT ================= */
  async logout() {
    return api.get("/auth/logout");
  },
};
