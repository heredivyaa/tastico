import api from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export function useUnreadNotificationCount() {
  return useQuery({
    queryKey: ["notification-unread-count"],
    queryFn: async () => {
      const res = await api.get("/notifications/unread-count");
      return res.data.count;
    },
    refetchInterval: 2*60000,
  });
}
