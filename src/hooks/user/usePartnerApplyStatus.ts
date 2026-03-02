import { useQuery } from "@tanstack/react-query";
import { userService } from "@/services/user.service";

export function usePartnerApplyStatus() {
    return useQuery({
        queryKey: ["partnerApplyStatus"],
        queryFn: () => userService.getApplyPartnerStatus(),
    });
}
