"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import axios from "axios";
import { FaWeightScale } from "react-icons/fa6";

export default function MenuDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [menu, setMenu] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function loadMenu() {
      try {
        const res = await axios.get(
          `/api/services/menus/${id}`
        );
        setMenu(res.data);
      } catch (err) {
        console.error("Menu load error", err);
      } finally {
        setLoading(false);
      }
    }

    loadMenu();
  }, [id]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!menu) return <p className="p-6">Menu not found</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 bg-amber-50">

      <Image
        src={menu.image?.url || "/placeholder.png"}
        alt={menu.name}
        width={400}
        height={400}
        unoptimized
        className="rounded-xl  h-64 object-cover"
      />

      <div>
        <h1 className="text-3xl font-bold">{menu.name}</h1>
        <p className="text-gray-600">
          {menu.category?.name} • {menu.cuisine?.name}
        </p>
      </div>

      <div className="flex justify-between">
        <p className="text-lg font-semibold">
        ₹{menu.price}
        </p>
        <p className="text-lg flex items-center gap-1 font-semibold">
          <FaWeightScale />{menu.weight}gm
        </p>
      </div>

      {menu.description && (
        <p className="text-gray-700">{menu.description}</p>
      )}

      {/* CTA */}
      <button className="px-6 py-3 bg-black text-white rounded">
        Book this menu
      </button>
    </div>
  );
}
