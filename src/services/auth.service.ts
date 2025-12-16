import api from "@/lib/api";

export const authService = {
  async register(data: any) {
    return (await api.post("/auth/register", data));
  },

  async login(data: any) {
    return (await api.post("/auth/login", data));
  },

  async otpLogin(data: any) {
    return (await api.post("/auth/otp-login", data));
  },

  async sendEmailOTP(data: any) {
    return (await api.post("/auth/send-verification-otp", data));
  },

  async verifyEmailOTP(data: any) {
    return (await api.post("/auth/verify-email", data));
  },

  async logout() {
    return (await api.get("/auth/logout"));
  },
};
