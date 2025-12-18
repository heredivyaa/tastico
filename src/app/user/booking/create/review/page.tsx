"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useCreateBooking } from "@/hooks/booking/useCreateBooking";
import { useRouter } from "next/navigation";

export default function ReviewPage() {
  const booking = useSelector((state: RootState) => state.booking);
  const { mutate, isPending } = useCreateBooking();
  const router = useRouter();

  const submit = () => {
    mutate(booking, {
      onSuccess: (res) => {
        router.push(
          `/user/booking/create/payment?bookingId=${res.bookingId}`
        );
      },
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Review Booking</h1>

      <pre className="bg-gray-100 p-4 rounded">
        {JSON.stringify(booking, null, 2)}
      </pre>

      <button
        onClick={submit}
        disabled={isPending}
        className="mt-4 bg-black text-white px-6 py-3 rounded"
      >
        Confirm & Pay
      </button>
    </div>
  );
}
