import { useMutation } from "@tanstack/react-query";
import { paymentService } from "@/services/payment.service";

export function useCreatePartnerOrder() {
    return useMutation({
        mutationFn: () => paymentService.createPartnerOrder(),
    });
}

export function useVerifyPartnerPayment() {
    return useMutation({
        mutationFn: (data: {
            razorpayOrderId: string;
            razorpayPaymentId: string;
            razorpaySignature: string;
        }) => paymentService.verifyPartnerPayment(data),
    });
}
