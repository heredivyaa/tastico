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
      <CardContent className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4">
        
        {/* LEFT */}
        <div className="flex items-center gap-4">
          <Image
            src={item.image?.url || "/menu.png"}
            alt={item.name}
            width={84}
            height={64}
            className="rounded-md object-cover"
          />

          <div>
            <p className="font-semibold text-base sm:text-lg">
              {item.name}
            </p>

            <div className="flex flex-wrap items-center gap-2 mt-1">
              <Badge variant="secondary">
                ₹{item.price}
              </Badge>

              {added && (
                <Badge className="bg-green-600 text-white">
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
            onClick={onView}
          >
            View
          </Button>

          {!added ? (
            <Button
              className="w-full sm:w-auto bg-green-500 hover:bg-green-700"
              onClick={onAdd}
            >
              Add
            </Button>
          ) : (
            <Button
              
              className="w-full sm:w-auto bg-red-500 hover:bg-red-700"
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
