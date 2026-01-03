// hooks/notifications/useNotifications.ts
import { useQuery, useMutation } from "@tanstack/react-query";
import api from "@/lib/api";

export function useNotifications() {
  const query = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const res = await api.get("/notifications/list");
      return res.data;
    },
  });

  const markAllRead = useMutation({
    mutationFn: async () => {
      await api.post("/notifications/mark-read");
    },
    onSuccess: () => query.refetch(),
  });

  return {
    ...query,
    markAllRead: markAllRead.mutate,
  };
}
