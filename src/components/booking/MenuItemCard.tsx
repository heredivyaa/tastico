"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type MenuItemCardProps = {
  item: any;
  added: boolean;
  onAdd: () => void;
  onRemove: () => void;
  onView: () => void;
};

export default function MenuItemCard({
  item,
  added,
  onAdd,
  onRemove,
  onView,
}: MenuItemCardProps) {
  return (
    <Card className="py-1">
      <CardContent className="flex items-center justify-between gap-2 sm:gap-4 p-3 sm:p-4">
        
        {/* LEFT */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Image
            src={item.image?.url || "/menu.png"}
            alt={item.name}
            width={84}
            height={64}
            className="rounded-md object-cover w-[70px] h-[55px] sm:w-[84px] sm:h-[64px]"
          />

          <div>
            <p className="font-semibold text-sm sm:text-base md:text-lg">
              {item.name}
            </p>

            <div className="flex flex-wrap items-center gap-1 sm:gap-2 mt-1">
              <Badge variant="secondary" className="text-xs sm:text-sm">
                ₹{item.price}
              </Badge>

              {added && (
                <Badge className="text-xs sm:text-sm">
                  Added
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
          <Button
            variant="outline"
            size="sm"
            className="px-4 py-2 text-xs sm:text-sm"
            onClick={onView}
          >
            View
          </Button>

          {!added ? (
            <Button
              size="sm"
              className="px-4 py-2 text-xs sm:text-sm"
              onClick={onAdd}
            >
              Add
            </Button>
          ) : (
            <Button
              size="sm"
              className="px-2 py-1 text-xs sm:text-sm"
              onClick={onRemove}
            >
              Remove
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}