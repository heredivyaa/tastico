import { useState } from "react";
import { useVerifyCompletionOtp } from "@/hooks/partner/usePartnerBookings";
import { useCompleteBooking } from "@/hooks/partner/usePartnerBookings";

export default function CompleteWorkOtp({ booking }: any) {
  const [otp, setOtp] = useState("");
  const verifyOtp = useVerifyCompletionOtp();
  const completeBooking = useCompleteBooking();

  if (booking.status !== "REACHED") return null;

  return (
    <div className="space-y-2">
      <input
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="Completion OTP"
        className="border p-2"
      />
      <button
        onClick={() =>
          verifyOtp.mutate({ bookingId: booking.id, otp })
        }
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        Verify Completion OTP
      </button>

      <button
        onClick={() => completeBooking.mutate(booking.id)}
        className="bg-green-700 text-white px-4 py-2 rounded"
      >
        Complete Booking
      </button>
    </div>
  );
}
