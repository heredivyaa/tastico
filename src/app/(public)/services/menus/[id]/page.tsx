"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { FaWeightScale } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { useMenuDetail } from "@/hooks/services/menu/useMenuDetail";
import AddToCartButton from "@/components/cart/AddToCartButton";

export default function MenuDetailPage() {
  const { id } = useParams<{ id: string }>();

  const { data: menu, isLoading, isError } = useMenuDetail(id);
  console.log(menu);

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Loading menu…
        </p>
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError || !menu) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <p className="text-primary-foreground/80 text-lg">
          Menu not found
        </p>
      </div>
    );
  }

  return (
    <section className=" py-4">
      <div className="max-w-2xl mx-auto rounded-2xl space-y-4 card p-4">

        {/* ================= IMAGE ================= */}
        <div className="bg-card rounded-2xl overflow-hidden border border-white/20 shadow-lg">
          <div className="relative w-full h-[300px] md:h-[400px]">
            <Image
              src={menu.image?.url || "/demoMenu.png"}
              alt={menu.name}
              fill
              unoptimized
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* ================= INFO ================= */}
        <div className="bg-card text-card-foreground rounded-2xl p-6 border border-white/20 shadow-sm space-y-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold">{menu.name}</h1>

            <div className="flex items-center gap-3 text-muted-foreground">
              <span>
                {menu.category?.name} • {menu.cuisine?.name}
              </span>

              {menu.isVeg ? (
                <span className="inline-flex items-center gap-1 text-green-600 font-medium">
                  <span className="w-2 h-2 rounded-full bg-green-600" />
                  Veg
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-red-600 font-medium">
                  <span className="w-2 h-2 rounded-full bg-red-600" />
                  Non-Veg
                </span>
              )}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-xl font-semibold text-primary">
              ₹{menu.price}
            </p>

            {menu.weight && (
              <p className="flex items-center gap-2 text-muted-foreground font-medium">
                <FaWeightScale />
                {menu.weight} gm
              </p>
            )}
          </div>

          {menu.description && (
            <p className="text-muted-foreground leading-relaxed">
              {menu.description}
            </p>
          )}
        </div>

        {/* ================= INGREDIENTS ================= */}
        {menu.ingredients?.length > 0 && (
          <div className="bg-card rounded-2xl p-6 border border-white/20 shadow-sm space-y-3">
            <h2 className="text-lg font-semibold">
              Ingredients Included
            </h2>

            <ul className="space-y-2">
              {menu.ingredients.map((item: any) => (
                <li
                  key={item.id}
                  className="flex justify-between items-center text-sm"
                >
                  <span className="font-medium">
                    {item.ingredient.name}
                  </span>

                  {/* ✅ Quantity only — NO PRICE */}
                  <span className="text-muted-foreground">
                    {item.quantity} {item.unit}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-xs text-muted-foreground">
              * Ingredients quantity may vary based on servings
            </p>
          </div>
        )}

        {/* ================= CTA ================= */}
        <div className="flex justify-end">
          <AddToCartButton
          type="MENU_ITEM"
          menuItemId={menu.id}
          alreadyInCart={menu.alreadyInCart}
        />
        </div>

      </div>
    </section>
  );
}
