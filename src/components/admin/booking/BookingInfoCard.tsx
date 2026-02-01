"use client";

import BillBreakdown from "@/components/booking/BillBreakdown";
import { getPartnerPercentage } from "@/app/utils/payout/getPartnerPercentage";

type Props = {
  bookingId: string;
  totalAmount: number;
  billBreakdown: any;
};

export default function BookingInfoCard({
  bookingId,
  totalAmount,
  billBreakdown,
}: Props) {
  const partnerPercentage = getPartnerPercentage(totalAmount);

  const slabs = [
    { min: 0, max: 999, percent: 100 },
    { min: 1000, max: 1999, percent: 70 },
    { min: 2000, max: 2999, percent: 60 },
    { min: 3000, max: 4999, percent: 50 },
    { min: 5000, max: 6999, percent: 40 },
    { min: 7000, max: Infinity, percent: 40 },
  ];

  const isActiveSlab = (slab: any) =>
    totalAmount >= slab.min && totalAmount <= slab.max;

  return (
    <div className="card shadow space-y-2 p-4">
      <div className="flex justify-between items-center card">
        <p>
          <b>Booking ID:</b>{" "}
          {bookingId.slice(0, 8).toUpperCase()}
        </p>

        <p>
          <b>Total Amount:</b> ₹{totalAmount}
        </p>
      </div>



      <BillBreakdown bill={billBreakdown} />

      {/* ✅ PARTNER % SLAB TABLE */}
      <div className="border rounded-md p-3 text-sm space-y-2">
        <p className="font-semibold">Partner Percentage Slabs</p>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-xs text-gray-500 border-b">
              <th className="py-1">Booking Amount</th>
              <th className="py-1">Partner %</th>
            </tr>
          </thead>

          <tbody>
            {slabs.map((slab, idx) => (
              <tr
                key={idx}
                className={`text-sm ${isActiveSlab(slab)
                    ? "bg-green-50 font-semibold text-green-700"
                    : ""
                  }`}
              >
                <td className="py-1">
                  ₹{slab.min}
                  {slab.max === Infinity ? "+" : ` – ₹${slab.max}`}
                </td>
                <td className="py-1">{slab.percent}%</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="text-xs text-gray-500 mt-2">
          Highlighted row shows the slab applied for this booking.
          Percentage is applied on individual service charges,
          not on total booking amount.
        </p>
      </div>
    </div>
  );
}
