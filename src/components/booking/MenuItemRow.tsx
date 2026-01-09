"use client";

import { useMenuDetail } from "@/hooks/services/menu/useMenuDetail";
import { useEffect } from "react";
interface Props {
  menuItemId: string;
  onPriceLoad: (id: string, price: number) => void;
}


export default function MenuItemRow({ menuItemId, onPriceLoad }: Props) {
  const {
    data: menu,
    isLoading,
    isError,
  } = useMenuDetail(menuItemId);

  // ----------------------------
  // SEND PRICE TO PARENT
  // ----------------------------
  useEffect(() => {
  if (menu) {
    onPriceLoad(menuItemId, menu.price);
  }
}, [menu, menuItemId, onPriceLoad]);


  if (isLoading) {
    return (
      <li className="flex justify-between py-2 text-gray-400">
        Loading menu...
      </li>
    );
  }

  if (isError || !menu) {
    return (
      <li className="flex justify-between py-2 text-red-500">
        Failed to load menu
      </li>
    );
  }

  

  return (
    <li className="flex justify-between py-2">
      <span>
        {menu.name}, {menu.category?.name}
      </span>
      <span>₹{menu.price}</span>
    </li>
  );
}
