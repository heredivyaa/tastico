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

    alreadyInCart: boolean;
    cartQuantity: number;
  };
};

const MenuCard = ({ menu }: MenuCardProps) => {
  return (
    <div
      className="
        border border-border
        rounded-xl p-3
        bg-card text-card-foreground
        flex flex-col gap-2
        transition
        hover:shadow-md
      "
    >
      {/* CLICKABLE AREA */}
      <Link href={`/services/menus/${menu.id}`} className="space-y-2">
        <div className="relative w-full h-32 sm:h-48 rounded-lg overflow-hidden">
          <Image
            src={menu.image?.url || "/demoMenu.png"}
            alt={menu.name}
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        <h3 className="font-semibold text-sm line-clamp-1">
          {menu.name}
        </h3>

        <p className="text-xs text-muted-foreground line-clamp-1">
          {menu.category?.name}
          {menu.cuisine?.name && ` • ${menu.cuisine.name}`}
        </p>
      </Link>

      {/* PRICE + CART */}
      <div className="flex items-center justify-between mt-auto pt-2">
        <p className="text-sm font-semibold text-foreground">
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
