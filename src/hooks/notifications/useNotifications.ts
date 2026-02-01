import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

export function useNotifications() {
  const queryClient = useQueryClient();

  /* ---------------- GET NOTIFICATIONS ---------------- */
  const query = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const res = await api.get("/notifications/list");
      return res.data;
    },
  });

  /* ---------------- MARK ALL AS READ ---------------- */
  const markAllRead = useMutation({
    mutationFn: async () => {
      await api.post("/notifications/mark-read");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  /* ---------------- MARK SINGLE NOTIFICATION AS READ ---------------- */
  const markReadById = useMutation({
    mutationFn: async (notificationId: string) => {
      await api.post(`/notifications/${notificationId}/mark-read`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  return {
    ...query,
    markAllRead: markAllRead.mutate,
    markReadById: markReadById.mutate,
    isMarkingAllRead: markAllRead.isPending,
    isMarkingOneRead: markReadById.isPending,
  };
}
