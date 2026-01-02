import { useQuery } from "@tanstack/react-query";
import { eventService } from "@/services/event.service";

export function useEventList() {
  return useQuery({
    queryKey: ["admin-events"],
    queryFn: async () => {
      const res = await eventService.list();
      return res.data.eventTypes ?? [];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
