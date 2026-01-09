"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useCreateBooking } from "@/hooks/user/booking/useCreateBooking";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import MenuItemRow from "@/components/booking/MenuItemRow";

export default function ReviewPage() {
  const booking = useSelector((state: RootState) => state.booking);
  const router = useRouter();
  const { mutate, isPending } = useCreateBooking();

  // ----------------------------
  // MENU PRICE STATE
  // ----------------------------
  const [menuPrices, setMenuPrices] = useState<Record<string, number>>({});


  const handlePriceLoad = (menuItemId: string, price: number) => {
  setMenuPrices((prev) => ({
    ...prev,
    [menuItemId]: price,
  }));
};


  const menuTotal = Object.values(menuPrices).reduce(
  (sum, price) => sum + price,
  0
);

  const guestCount = booking.guestCount ?? 1;

  const isChefOrCook =
    booking.serviceCategory.includes("CHEF") ||
    booking.serviceCategory.includes("COOK");

  // ----------------------------
  // 🚨 GUARDS & REDIRECTS
  // ----------------------------
  useEffect(() => {
    // Missing booking details → go back to details page
    if (
      !booking.cityId ||
      booking.serviceCategory.length === 0 ||
      !booking.bookingDate ||
      !booking.startTime ||
      !booking.endTime ||
      !booking.addressLine1 ||
      booking.guestCount < 1
    ) {
      router.replace("/user/booking/create/details");
      return;
    }

    // Missing menu for Chef / Cook → go to menu page
    if (isChefOrCook && booking.menuItems.length === 0) {
      router.replace("/user/booking/create/menu");
      return;
    }
  }, [booking, isChefOrCook, router]);

  // ----------------------------
  // PRICE CALCULATION
  // ----------------------------
  let totalAmount = 0;
  const platForm=50;

  if (guestCount === 1) {
    totalAmount = 100 + 40 + menuTotal;
  } else {
    totalAmount = guestCount * 60 + platForm + menuTotal;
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
          router.push(
            `/user/booking/create/payment?bookingId=${data.bookingId}`
          );
        },
        onError: () => {
          alert("Booking failed. Please try again.");
        },
      }
    );
  };

  // ----------------------------
  // LOADING WHILE REDIRECTING
  // ----------------------------
  if (!booking) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-gray-500">
        Loading booking...
      </div>
    );
  }
  console.log(booking);

  return (
    <div className="max-w-4xl mx-auto py-4 px-2 space-y-2">
      <h1 className="text-3xl font-bold text-white">Review Booking</h1>

      {/* SERVICE */}
      <div className="bg-white rounded-lg shadow p-5 space-y-2">
        <p>
          <strong>Service:</strong>{" "}
          {booking.serviceCategory.join(", ")}
        </p>
        <p><strong>Date:</strong> {booking.bookingDate}</p>
        <p><strong>Time:</strong> {booking.startTime} – {booking.endTime}</p>
        <p><strong>Guests:</strong> {guestCount}</p>
      </div>

      {/* MENU */}
      <div className="bg-white rounded-lg shadow p-5 space-y-4">
        <h2 className="text-xl font-semibold">Selected Menu</h2>

        <ul className="divide-y">
          {booking.menuItems.map((item) => (
            <MenuItemRow
              key={item.menuItemId}
              menuItemId={item.menuItemId}
              onPriceLoad={handlePriceLoad}
            />
          ))}
        </ul>

        <div className="flex justify-between font-medium pt-2">
          <span>Menu Price</span>
          <span>₹{menuTotal}</span>
        </div>
      </div>

      {/* BILL BREAKDOWN */}
      <div className="bg-gray-50 rounded-lg border p-5 space-y-2">
        <div className="flex justify-between">
          <span>Menu Total</span>
          <span>₹{menuTotal}</span>
        </div>

        <div className="flex justify-between">
          <span>Guest Charges</span>
          <span>
            ₹{guestCount === 1 ? 100 : guestCount * 60}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Platform Fee</span>
          <span>₹{platForm}</span>
        </div>

        <div className="flex justify-between font-bold text-lg border-t pt-2">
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
