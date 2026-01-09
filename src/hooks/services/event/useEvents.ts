import api from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { Event } from "@/types/event";

export default function useEvents() {
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async () => {
      const res = await api.get("/services/events/list");
      return res.data.events ?? [];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
