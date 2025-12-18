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

  if (isLoading) {
    return <p className="p-6">Loading menus...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6 bg-amber-50">
      <h1 className="text-2xl font-bold">Select Menu</h1>

      {/* ---------------- MENU LIST ---------------- */}
      {menus.map((item) => {
        const added = isMenuAdded(item.id);

        return (
          <div
            key={item.id}
            className="border rounded p-4 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-600">₹{item.price}</p>
            </div>

            <div className="flex gap-2">
              {/* VIEW BUTTON */}
              <button
                onClick={() =>
                  router.push(`/services/menus/${item.id}`)
                }
                className="px-4 py-2 border rounded"
              >
                View
              </button>

              {/* ADD / REMOVE BUTTON */}
              {!added ? (
                <button
                  onClick={() =>
                    dispatch(
                      addMenuItem({
                        menuItemId: item.id,
                      })
                    )
                  }
                  className="px-4 py-2 bg-black text-white rounded"
                >
                  Add
                </button>
              ) : (
                <button
                  onClick={() =>
                    dispatch(removeMenuItem(item.id))
                  }
                  className="px-4 py-2 bg-red-600 text-white rounded"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        );
      })}

      {/* ---------------- BOOKING NOTES ---------------- */}
      <div>
        <label className="block font-semibold mb-1">
          Booking Notes (Optional)
        </label>

        <textarea
          rows={4}
          placeholder="Any special preferences, spice level, allergies, or instructions..."
          className="w-full border rounded p-3"
          value={booking.bookingNotes}
          onChange={(e) =>
            dispatch(
              setBookingField({
                key: "bookingNotes",
                value: e.target.value,
              })
            )
          }
        />
      </div>

      {/* ---------------- CONTINUE ---------------- */}
      <button
        disabled={isChefOrCook && booking.menuItems.length === 0}
        onClick={() => router.push("/user/booking/create/review")}
        className="bg-black text-white px-6 py-3 rounded disabled:opacity-50"
      >
        Continue
      </button>
    </div>
  );
}
