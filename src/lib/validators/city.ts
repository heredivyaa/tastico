import { z } from "zod";

export const citySchema = z.object({
  name: z.string().min(2, "City name is required"),
  image: z.string().url().optional(),
  isActive: z.boolean().optional(),
});
