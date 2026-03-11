"use client";

import Image from "next/image";
import { useState, useMemo } from "react";
import { useUpdateBookingItems } from "@/hooks/admin/booking";
import { useQuery } from "@tanstack/react-query";
import { menuService } from "@/services/menu.service";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Minus, Search, PlusCircle } from "lucide-react";

interface Props {
  bookingId: string;
  items: any[];
}

export default function BookingMenuItems({ bookingId, items }: Props) {
  const { mutate, isPending } = useUpdateBookingItems(bookingId);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch all menu items for adding
  const { data: allMenuItemsData } = useQuery({
    queryKey: ["admin-all-menu-items"],
    queryFn: () => menuService.list(),
  });

  const allMenuItems = allMenuItemsData?.menus || [];

  const handleUpdateQuantity = (menuItemId: string, newQty: number) => {
    if (newQty < 1) return;
    const updatedItems = items.map((item) =>
      item.menuItemId === menuItemId ? { ...item, quantity: newQty } : { menuItemId: item.menuItemId, quantity: item.quantity }
    );
    mutate({ items: updatedItems });
  };

  const handleRemoveItem = (menuItemId: string) => {
    if (!window.confirm("Are you sure you want to remove this item?")) return;
    const updatedItems = items
      .filter((item) => item.menuItemId !== menuItemId)
      .map((item) => ({ menuItemId: item.menuItemId, quantity: item.quantity }));
    mutate({ items: updatedItems });
  };

  const handleAddItem = (menuItem: any) => {
    // Check if item already exists
    const existingItem = items.find((i) => i.menuItemId === menuItem.id);
    if (existingItem) {
      handleUpdateQuantity(menuItem.id, existingItem.quantity + 1);
      return;
    }

    const updatedItems = [
      ...items.map((i) => ({ menuItemId: i.menuItemId, quantity: i.quantity })),
      { menuItemId: menuItem.id, quantity: 1 },
    ];
    mutate({ items: updatedItems });
    setSearchTerm("");
  };

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return [];
    return allMenuItems.filter((item: any) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 5); // Show top 5 matches
  }, [searchTerm, allMenuItems]);

  return (
    <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center gap-2">
          Menu Items
        </h2>
        {isPending && <span className="text-xs text-muted-foreground animate-pulse">Updating...</span>}
      </div>

      {!items.length ? (
        <p className="text-sm text-muted-foreground italic border border-dashed border-border rounded-lg p-4 text-center">
          No menu items added for this booking.
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((item: any) => {
            const price = item.menuItem?.price || 0;
            const qty = item.quantity;
            const subtotal = price * qty;

            return (
              <div
                key={item.menuItemId}
                className="flex items-center justify-between gap-4 p-3 border border-border rounded-lg hover:bg-muted/30 transition group"
              >
                {/* ================= LEFT: Info ================= */}
                <div className="flex items-center gap-3 min-w-0">
                  {/* Image */}
                  {item.menuItem?.image?.url ? (
                    <Image
                      src={item.menuItem.image.url}
                      alt={item.menuItem.name}
                      width={64}
                      height={44}
                      className="rounded-md object-cover border border-border flex-shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-11 rounded-md bg-muted flex items-center justify-center text-muted-foreground text-[10px] flex-shrink-0">
                      No Image
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="font-semibold truncate text-sm">
                      {item.menuItem?.name || "Unknown Item"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      ₹{price} / unit
                    </p>
                  </div>
                </div>

                {/* ================= RIGHT: Controls ================= */}
                <div className="flex items-center gap-4">
                  {/* Quantity Controls */}
                  <div className="flex items-center bg-background border border-border rounded-md px-1 py-0.5">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => handleUpdateQuantity(item.menuItemId, qty - 1)}
                      disabled={isPending || qty <= 1}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center text-sm font-medium">
                      {qty}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => handleUpdateQuantity(item.menuItemId, qty + 1)}
                      disabled={isPending}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Subtotal & Delete */}
                  <div className="text-right min-w-[80px]">
                    <p className="font-bold text-sm">
                      ₹{subtotal}
                    </p>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive opacity-0 group-hover:opacity-100 transition"
                    onClick={() => handleRemoveItem(item.menuItemId)}
                    disabled={isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= ADD NEW ITEM ================= */}
      <div className="pt-4 border-t border-border space-y-3">
        <label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Add New Item
        </label>
        
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-muted-foreground" />
          </div>
          <input
            type="text"
            placeholder="Search and add menu item..."
            className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {/* Search Results Dropdown */}
          {searchTerm.trim() !== "" && (
            <div className="absolute z-10 w-full mt-1 bg-card border border-border rounded-lg shadow-xl overflow-hidden max-h-60 overflow-y-auto">
              {filteredItems.length > 0 ? (
                filteredItems.map((menuItem: any) => (
                  <button
                    key={menuItem.id}
                    className="w-full flex items-center gap-3 p-3 hover:bg-muted transition text-left"
                    onClick={() => handleAddItem(menuItem)}
                  >
                    {menuItem.image?.url ? (
                      <Image
                        src={menuItem.image.url}
                        alt={menuItem.name}
                        width={40}
                        height={40}
                        className="rounded object-cover flex-shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-muted rounded flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{menuItem.name}</p>
                      <p className="text-xs text-muted-foreground">₹{menuItem.price}</p>
                    </div>
                    <PlusCircle className="h-4 w-4 text-primary" />
                  </button>
                ))
              ) : (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  No items found matching "{searchTerm}"
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
