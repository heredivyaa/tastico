import { useMutation } from "@tanstack/react-query";
import { authService } from "@/services/auth.service";

export function useRegisterPartner() {
    return useMutation({
        mutationFn: (formData: FormData) => authService.registerPartner(formData),
    });
}
