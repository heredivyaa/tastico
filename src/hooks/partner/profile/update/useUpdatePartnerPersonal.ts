import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

export function useUpdatePartnerPersonal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await api.put(
        "/partner/profile/update/personal",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return res.data;
    },

    onSuccess: () => {
      // 🔄 Refetch partner profile
      queryClient.invalidateQueries({
        queryKey: ["partner-profile"],
      });
    },
  });
}
