"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useCreateBooking } from "@/hooks/booking/useCreateBooking";
import { useRouter } from "next/navigation";
import { useState } from "react";
import MenuItemRow from "@/components/booking/MenuItemRow";

export default function ReviewPage() {
  const booking = useSelector((state: RootState) => state.booking);
  const router = useRouter();
  const { mutate, isPending } = useCreateBooking();

  // ----------------------------
  // PRICE STATE
  // ----------------------------
  const [menuPrices, setMenuPrices] = useState<number[]>([]);

  const handlePriceLoad = (price: number) => {
    setMenuPrices((prev) =>
      prev.includes(price) ? prev : [...prev, price]
    );
  };

  const menuTotal = menuPrices.reduce((sum, p) => sum + p, 0);
  const totalAmount = menuTotal * (booking.guestCount ?? 0);

  // ----------------------------
  // GUARD
  // ----------------------------
  if (!booking || !booking.menuItems?.length) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-gray-500">
        Loading booking...
      </div>
    );
  }

  // ----------------------------
  // SUBMIT
  // ----------------------------
  const submit = () => {
    mutate(
      {
        ...booking,
        totalAmount,
      },
      {
        onSuccess: (data) => {
          console.log("Booking created:", data);

          // ✅ NOW THIS WORKS
          router.push(
            `/user/booking/create/payment?bookingId=${data.bookingId}`
          );
        },
        onError: (err) => {
          console.error("Booking create failed:", err);
          alert("Booking failed. Please try again.");
        },
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Review Booking</h1>

      {/* SERVICE */}
      <div className="bg-white rounded-lg shadow p-5 space-y-2">
        <p>
          <strong>Service:</strong>{" "}
          {Array.isArray(booking.serviceCategory)
            ? booking.serviceCategory.join(", ")
            : booking.serviceCategory}
        </p>
        <p><strong>Date:</strong> {booking.bookingDate}</p>
        <p><strong>Time:</strong> {booking.startTime} – {booking.endTime}</p>
        <p><strong>Guests:</strong> {booking.guestCount}</p>
      </div>

      {/* MENU */}
      <div className="bg-white rounded-lg shadow p-5 space-y-4">
        <h2 className="text-xl font-semibold">Selected Menu</h2>

        <ul className="divide-y">
          {booking.menuItems.map((item: any) => (
            <MenuItemRow
              key={item.menuItemId}
              menuItemId={item.menuItemId}
              onPriceLoad={handlePriceLoad}
            />
          ))}
        </ul>

        <div className="flex justify-between font-medium pt-2">
          <span>Menu Total (per guest)</span>
          <span>₹{menuTotal}</span>
        </div>
      </div>

      {/* TOTAL */}
      <div className="bg-gray-50 rounded-lg border p-5">
        <div className="flex justify-between text-lg font-bold">
          <span>Total Amount</span>
          <span>₹{totalAmount}</span>
        </div>
      </div>

      {/* ACTION */}
      <button
        onClick={submit}
        disabled={isPending || menuPrices.length === 0}
        className={`w-full py-4 rounded-lg text-lg font-semibold transition ${
          isPending
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-black text-white hover:bg-gray-900"
        }`}
      >
        {isPending ? "Creating Booking..." : "Confirm & Pay"}
      </button>
    </div>
  );
}
