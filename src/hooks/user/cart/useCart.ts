// hooks/user/cart/useCart.ts
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { cartKeys } from "./cart.keys";

export const useCart = () =>
  useQuery({
    queryKey: cartKeys.all,
    queryFn: async () => {
      const res = await api.get("/users/cart");
      return res.data;
    },
  });
