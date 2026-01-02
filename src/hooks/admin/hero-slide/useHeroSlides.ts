import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function useHeroSlides() {
  return useQuery({
    queryKey: ["admin-hero-slides"],
    queryFn: async () => {
      const res = await axios.get("/api/admin/hero-slide/list");
      return res.data.slides ?? [];
    },
    staleTime: 1000 * 60 * 5,
  });
}
