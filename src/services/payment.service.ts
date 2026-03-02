import api from "@/lib/api";

export const paymentService = {
  // ===============================
  // STEP-6: CREATE PARTNER REG ORDER
  // ===============================
  async createPartnerOrder() {
    return api.post("/payment/create-order", {
      type: "PARTNER_REG",
    });
  },

  // ===============================
  // VERIFY PAYMENT
  // ===============================
  async verifyPartnerPayment(data: {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) {
    return api.post("/payment/verify", data);
  },
};
