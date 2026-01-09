import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { Event } from "@/types/event";

export default function useEvent(id?: string) {
  return useQuery<Event>({
    queryKey: ["event", id],
    queryFn: async () => {
      const res = await api.get(`/services/events/${id}`);
      return res.data;
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}
