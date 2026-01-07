"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  addMenuItem,
  removeMenuItem,
  setBookingField,
} from "@/store/booking/booking.slice";
import { useRouter } from "next/navigation";
import { useMenus } from "@/hooks/menu/useMenus";

/* shadcn ui */
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import Image from "next/image";

export default function MenuPage() {
  const { data, isLoading } = useMenus();
  const dispatch = useDispatch();
  const router = useRouter();
  const booking = useSelector((state: RootState) => state.booking);

  const menus = data?.menus ?? [];

  const isChefOrCook =
    booking.serviceCategory.includes("CHEF") ||
    booking.serviceCategory.includes("COOK");

  const isMenuAdded = (menuId: string) =>
    booking.menuItems.some((m) => m.menuItemId === menuId);

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-[300px] flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6 bg-white rounded-lg shadow">
      {/* ---------------- HEADER ---------------- */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold">Select Menu</h1>
        {isChefOrCook && (
          <p className="text-sm text-muted-foreground">
            Menu selection is required for Chef / Cook services
          </p>
        )}
      </div>

      {/* ---------------- MENU LIST ---------------- */}
      <div className="space-y-3">
        {menus.map((item) => {
          const added = isMenuAdded(item.id);

          return (
            <Card key={item.id} className="py-1">
              <CardContent className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4">
                
                {/* LEFT */}
                <div className="flex items-center gap-4">
                  {/* IMAGE */}
                  <Image
                    src={item.image?.url || "/menu.png"}
                    alt={item.name}
                    width={64}
                    height={48}
                    className="sm:w-[84px] sm:h-[64px] rounded-md object-cover"
                  />

                  {/* DETAILS */}
                  <div>
                    <p className="font-semibold text-base sm:text-lg">
                      {item.name}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <Badge variant="secondary">₹{item.price}</Badge>

                      {added && (
                        <Badge
                          variant="secondary"
                          className="bg-green-600 text-white"
                        >
                          Added
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto"
                    onClick={() =>
                      router.push(`/services/menus/${item.id}`)
                    }
                  >
                    View
                  </Button>

                  {!added ? (
                    <Button
                      className="w-full sm:w-auto bg-green-500 hover:bg-green-700"
                      onClick={() =>
                        dispatch(
                          addMenuItem({
                            menuItemId: item.id,
                          })
                        )
                      }
                    >
                      Add
                    </Button>
                  ) : (
                    <Button
                      
                      className="w-full sm:w-auto"
                      onClick={() =>
                        dispatch(removeMenuItem(item.id))
                      }
                    >
                      Remove
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Separator />

      {/* ---------------- SPECIAL INSTRUCTIONS ---------------- */}
      <div className="space-y-2">
        <label className="font-semibold">
          Special Instructions
        </label>

        <Textarea
          rows={5}
          placeholder="Eg: Arrival instructions, special requests..."
          value={booking.specialInstructions}
          onChange={(e) =>
            dispatch(
              setBookingField({
                key: "specialInstructions",
                value: e.target.value,
              })
            )
          }
        />

        <p className="text-xs text-muted-foreground">
          These instructions will be shared with the service provider.
        </p>
      </div>

      {/* ---------------- CONTINUE ---------------- */}
      <Button
        className="w-full h-11 sm:h-12 text-base sm:text-lg"
        disabled={isChefOrCook && booking.menuItems.length === 0}
        onClick={() => router.push("/user/booking/create/review")}
      >
        Continue
      </Button>
    </div>
  );
}
