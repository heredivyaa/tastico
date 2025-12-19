// src/hooks/apply-for-partner/usePartnerPreview.ts

import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

export const PARTNER_PREVIEW_QUERY_KEY = ["apply-for-partner", "preview"];

export function usePartnerPreview() {
  return useQuery({
    queryKey: PARTNER_PREVIEW_QUERY_KEY,
    queryFn: async () => {
      const res = await api.get("/users/apply-for-partner/preview");

      /**
       * Backend response format:
       * {
       *   success: boolean,
       *   message: string,
       *   data: {
       *     profile: PartnerProfile | null
       *   }
       * }
       */
      return res.data?.profile ?? null;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
}
