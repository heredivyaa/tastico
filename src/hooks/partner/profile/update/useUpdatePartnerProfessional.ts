import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

/**
 * Must match Prisma enum ServiceCategory
 */
export type ServiceCategory =
  | "CHEF"
  | "COOK"
  | "BARTENDER"
  | "WAITER"
  | "CLEANER";

export interface SkillPayload {
  category: ServiceCategory;
  detail?: string;
}

export interface UpdateProfessionalPayload {
  yearsOfExperience?: number;
  expertise?: string;
  serviceCategories?: ServiceCategory[];
  preferredLocations?: string[];
  skills?: SkillPayload[];
}

export function useUpdatePartnerProfessional() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: UpdateProfessionalPayload) => {
      const res = await api.put(
        "/partner/profile/update/professional",
        payload
      );
      return res.data;
    },

    onSuccess: () => {
      // 🔄 Refetch partner profile
      queryClient.invalidateQueries({
        queryKey: ["partner-profile"],
      });
    },
  });
}
