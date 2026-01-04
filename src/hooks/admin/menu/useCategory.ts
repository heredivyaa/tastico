import { useQuery, useMutation } from "@tanstack/react-query";
import { categoryService } from "@/services/category.service";

/* ================= GET CATEGORY ================= */

export const useCategory = (id: string) => {
  return useQuery({
    queryKey: ["category", id],
    enabled: !!id,
    queryFn: async () => {
      const res = await categoryService.get(id);
      return res.data.category;
    },
  });
};

/* ================= UPDATE CATEGORY ================= */

export const useUpdateCategory = () => {
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: { name: string; image: string | null };
    }) => {
      return categoryService.update(id, data);
    },
  });
};
