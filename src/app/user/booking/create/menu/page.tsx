"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  addMenuItem,
  removeMenuItem,
  setBookingField,
} from "@/store/booking/booking.slice";
import { useRouter } from "next/navigation";

import {
  useMenuCategories,
  useMenuCuisines,
} from "@/hooks/services/menu/useMenuFilters";
import { useMenus } from "@/hooks/services/menu/useMenus";
import useEvents from "@/hooks/services/event/useEvents";
import { formatServiceCategories } from "@/lib/formatServiceCategory";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";

import MenuFilters from "@/components/booking/MenuFilters";
import MenuList from "@/components/booking/MenuList";
import EventSelectDropdown from "@/components/booking/EventSelectDropdown";

const ITEMS_PER_PAGE = 5;

export default function MenuPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const booking = useSelector((state: RootState) => state.booking);

  /* ---------------- FILTER STATE ---------------- */
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [page, setPage] = useState(1);

  /* ---------------- DATA ---------------- */
  const { data, isLoading: menusLoading } = useMenus({
    search,
    categoryId: category || undefined,
    cuisineId: cuisine || undefined,
    page,
    limit: ITEMS_PER_PAGE,
  });

  const { data: events = [], isLoading: eventsLoading } = useEvents();
  const { data: categories = [] } = useMenuCategories();
  const { data: cuisines = [] } = useMenuCuisines();

  const menus = data?.menus ?? [];
  const totalPages = data?.pagination?.totalPages ?? 1;

  /* ---------------- HELPERS ---------------- */

  const isChefOrCook =
    booking.serviceCategory.includes("CHEF") ||
    booking.serviceCategory.includes("COOK");

  const isBartender = booking.serviceCategory.includes("BARTENDER");

  const hideMenuSection =
    booking.serviceCategory.includes("SINGER") ||
    booking.serviceCategory.includes("CLEANER") ||
    booking.serviceCategory.includes("WAITER");

  const isMenuAdded = (menuId: string) =>
    booking.menuItems.some((m) => m.menuItemId === menuId);

  useEffect(() => {
    setPage(1);
  }, [search, category, cuisine]);

  useEffect(() => {
    if (isBartender && categories.length > 0 && !category && !search && !cuisine) {
      // Find a category that represents drinks/cocktails to set as default filter
      const defaultCat = categories.find((c: any) => 
        c.name.toLowerCase().includes("cocktail") || 
        c.name.toLowerCase().includes("mocktail") ||
        c.name.toLowerCase().includes("drink")
      );
      if (defaultCat) {
        setCategory(defaultCat.id);
      }
    }
  }, [isBartender, categories, category, search, cuisine]);

  /* ---------------- LOADING ---------------- */
  if (menusLoading || eventsLoading) {
    return (
      <div className="min-h-[300px] flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  /* ---------------- UI ---------------- */
  return (
    <div className="pt-2 pb-6">
      <div
        className="
          max-w-4xl mx-auto
          p-4 sm:p-6 space-y-6
          bg-card text-foreground
          rounded-2xl border border-border
          shadow-sm
        "
      >
        {/* HEADER */}
        <h1 className="text-xl sm:text-2xl font-bold">
          Select Menu & Event
        </h1>

        {/* ---------------- EVENT SELECTION ---------------- */}
        <EventSelectDropdown
          events={events}
          selectedEventId={booking.eventTypeId}
          onSelect={(id) =>
            dispatch(
              setBookingField({
                key: "eventTypeId",
                value: id,
              })
            )
          }
        />

        {/* ---------------- MENU SECTION ---------------- */}
        {!hideMenuSection && (
          <>
            <MenuFilters
              search={search}
              onSearch={setSearch}
              category={category}
              cuisine={cuisine}
              categories={categories}
              cuisines={cuisines}
              onCategoryChange={setCategory}
              onCuisineChange={setCuisine}
            />

            <MenuList
              menus={menus}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              isMenuAdded={isMenuAdded}
              onView={(id) =>
                router.push(`/services/menus/${id}`)
              }
              onAdd={(id) =>
                dispatch(addMenuItem({ menuItemId: id }))
              }
              onRemove={(id) =>
                dispatch(removeMenuItem(id))
              }
            />

            <Separator />
          </>
        )}

        {/* Simple Service Helper Message */}
        {hideMenuSection && (
          <>
            <div className="text-center text-muted-foreground text-sm py-4">
              Menu selection is not required for {formatServiceCategories(booking?.serviceCategory || [])} service
            </div>
            <Separator />
          </>
        )}

        

        <Separator />

        {/* ---------------- SPECIAL INSTRUCTIONS ---------------- */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Special Instructions
          </label>

          <Textarea
            rows={4}
            placeholder="Any preferences, allergies, timing notes…"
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
        </div>

        {/* ---------------- CONTINUE BUTTON ---------------- */}
        <Button
          className="w-full h-12 text-lg"
          disabled={(isChefOrCook || isBartender) && booking.menuItems.length === 0}
          onClick={() =>
            router.push("/user/booking/create/review")
          }
        >
          Continue
        </Button>

        {/* Chef/Cook/Bartender Helper Text */}
        {(isChefOrCook || isBartender) && booking.menuItems.length === 0 && (
          <p className="text-sm text-muted-foreground text-center">
            Please select at least one {isBartender ? "drink" : "menu item"} for {isBartender ? "Bartender" : "Chef/Cook"} service
          </p>
        )}
      </div>
    </div>
  );
}
