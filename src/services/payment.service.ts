import api from "@/lib/api";

export const paymentService = {
  // ===============================
  // STEP-6: CREATE PARTNER REG ORDER
  // ===============================
  async createPartnerOrder() {
    const res = await api.post("/payment/create-order", {
      type: "PARTNER_REGISTRATION",
    });
    return res.data;
  },

  // ===============================
  // VERIFY PAYMENT
  // ===============================
  async verifyPartnerPayment(data: {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) {
    const res = await api.post("/payment/verify", data);
    return res.data;
  },
};
