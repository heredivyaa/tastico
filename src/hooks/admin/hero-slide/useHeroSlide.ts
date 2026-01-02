import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function useHeroSlide(id: string) {
  return useQuery({
    queryKey: ["admin-hero-slide", id],
    queryFn: async () => {
      const res = await axios.get(
        `/api/admin/hero-slide/${id}`
      );
      return res.data.slide;
    },
    enabled: !!id,
  });
}
