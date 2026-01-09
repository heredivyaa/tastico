"use client";

import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "../cart/AddToCartButton";

type MenuCardProps = {
  menu: {
    id: string;
    name: string;
    price: number;

    image?: {
      url?: string | null;
    } | null;

    category?: {
      name?: string;
    } | null;

    cuisine?: {
      name?: string;
    } | null;

    // 👇 cart-related fields from API
    alreadyInCart: boolean;
    cartQuantity: number;
  };
};


const MenuCard = ({ menu }: MenuCardProps) => {
  return (
    <div className="border rounded-xl p-3 hover:shadow-md transition bg-white flex flex-col gap-2">

      {/* Clickable Area */}
      <Link href={`/services/menus/${menu.id}`}>
        <div className="relative w-full h-32 sm:h-48 rounded-lg overflow-hidden">
          <Image
            src={menu.image?.url || "/demoMenu.png"}
            alt={menu.name}
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        <h3 className="font-semibold text-sm line-clamp-1 mt-2">
          {menu.name}
        </h3>

        <p className="text-xs text-gray-500 line-clamp-1">
          {menu.category?.name}
          {menu.cuisine?.name && ` • ${menu.cuisine.name}`}
        </p>
      </Link>

      {/* Price + Cart Button (NO LINK) */}
      <div className="flex items-center justify-between mt-auto">
        <p className="text-sm font-medium text-gray-800">
          ₹{menu.price}
        </p>

        <AddToCartButton
          type="MENU_ITEM"
          menuItemId={menu.id}
          alreadyInCart={menu.alreadyInCart}
          cartQuantity={menu.cartQuantity}
        />

      </div>
    </div>
  );
};

export default MenuCard;
