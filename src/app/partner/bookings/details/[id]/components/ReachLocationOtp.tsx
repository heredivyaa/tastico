import { useState } from "react";
import { useVerifyArrivalOtp } from "@/hooks/partner/usePartnerBookings";

export default function ReachLocationOtp({ booking }: any) {
  const [otp, setOtp] = useState("");
  const { mutate, isPending } = useVerifyArrivalOtp();
  const isAccepted = booking.bookingPartners[0]?.accepted;

  if (isAccepted === false) return null;
  if (booking.status === "REACHED" || booking.status === "COMPLETED") return null;

  return (
    <div className="space-y-2">
      <input
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="Arrival OTP"
        className="border p-2"
      />
      <button
        onClick={() => mutate({ bookingId: booking.id, otp })}
        disabled={isPending}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Verify Arrival OTP
      </button>
    </div>
  );
}
