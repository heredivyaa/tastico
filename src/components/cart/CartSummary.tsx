"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { useDispatch } from "react-redux";

import {
  addMenuItem,
  setBookingField,
} from "@/store/booking/booking.slice";

const CartSummary = ({ cart }: { cart: any[] }) => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();

  const isUser = pathname.startsWith("/user");

  const handleProceedToBooking = () => {
    dispatch(setBookingField({ key: "menuItems", value: [] }));

    cart.forEach((item) => {
      if (item.menuItem) {
        for (let i = 0; i < item.quantity; i++) {
          dispatch(addMenuItem({ menuItemId: item.menuItem.id }));
        }
      }

      if (item.eventType) {
        dispatch(
          setBookingField({
            key: "eventTypeId",
            value: item.eventType.id,
          })
        );
      }
    });

    router.push(
      isUser
        ? "/user/booking/create"
        : "/admin/booking/create"
    );
  };


  const total = cart.reduce((sum, item) => {
    if (item.menuItem) {
      return sum + item.menuItem.price * item.quantity;
    }
    if (item.eventType) {
      return sum + item.eventType.price;
    }
    return sum;
  }, 0);

  return (
    <div className="card shadow-sm">
      <h2 className="text-lg font-semibold mb-3">Summary</h2>

      <p className="flex justify-between text-sm">
        <span>Total Items</span>
        <span>{cart.length}</span>
      </p>

      <p className="flex justify-between font-bold mt-3">
        <span>Total Amount</span>
        <span>₹{total}</span>
      </p>

      <button
        onClick={handleProceedToBooking}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-2 mt-4 rounded-md transition"
      >
        Proceed to Booking
      </button>
    </div>
  );
};

export default CartSummary;
