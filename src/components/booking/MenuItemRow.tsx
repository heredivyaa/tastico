"use client";

import axios from "axios";
import { useEffect, useState } from "react";

interface Props {
  menuItemId: string;
  onPriceLoad: (price: number) => void;
}

export default function MenuItemRow({ menuItemId, onPriceLoad }: Props) {
  const [menu, setMenu] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // ----------------------------
  // FETCH MENU
  // ----------------------------
  useEffect(() => {
    if (!menuItemId) return;

    async function loadMenu() {
      try {
        const res = await axios.get(`/api/services/menus/${menuItemId}`);
        setMenu(res.data);
      } catch (err) {
        console.error("Menu load error", err);
      } finally {
        setLoading(false);
      }
    }

    loadMenu();
  }, [menuItemId]);

  // ----------------------------
  // SEND PRICE TO PARENT (FIXED)
  // ----------------------------
  useEffect(() => {
    if (menu?.price) {
      onPriceLoad(menu.price);
    }
  }, [menu?.price, onPriceLoad]);

  if (loading) {
    return (
      <li className="flex justify-between py-2 text-gray-400">
        Loading menu...
      </li>
    );
  }

  if (!menu) {
    return (
      <li className="flex justify-between py-2 text-red-500">
        Failed to load menu
      </li>
    );
  }

  return (
    <li className="flex justify-between py-2">
      <span>{menu.name},{menu.category.name}</span>
      <span>₹{menu.price}</span>
    </li>
  );
}
