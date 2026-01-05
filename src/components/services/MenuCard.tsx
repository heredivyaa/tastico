"use client";

import Link from "next/link";
import Image from "next/image";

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
  };
};

const MenuCard = ({ menu }: MenuCardProps) => {
  return (
    <Link
      href={`/services/menus/${menu.id}`}
      className="border rounded-xl p-3 hover:shadow-md transition bg-white flex flex-col gap-2"
    >
      <div className="relative w-full h-32 rounded-lg overflow-hidden">
        <Image
          src={menu.image?.url || "/placeholder.png"}
          alt={menu.name}
          fill
          unoptimized
          className="object-cover"
        />
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-sm line-clamp-1">
          {menu.name}
        </h3>

        <p className="text-sm font-medium text-gray-800">
          ₹{menu.price}
        </p>

        <p className="text-xs text-gray-500 line-clamp-1">
          {menu.category?.name}
          {menu.cuisine?.name && ` • ${menu.cuisine.name}`}
        </p>
      </div>
    </Link>
  );
};

export default MenuCard;
