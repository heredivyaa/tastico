// src/hooks/services/partner/usePartners.ts
import api from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export function usePartners(cityId: string) {
  return useQuery({
    queryKey: ["partners", cityId],
    queryFn: async () => {
      const res = await api.get("/services/partner/list", {
        params: cityId ? { cityId } : {},
      });

      return res.data?.partners ?? [];
    },

    // ✅ React Query v5 replacement for keepPreviousData
    placeholderData: (previousData) => previousData,
  });
}
