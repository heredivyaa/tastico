import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookingStatusColor, formatDate, formatTime } from "@/components/shared/BookingStatusColor";


export default function BookingOverview({ booking }: any) {
  const isPartnerAssigned = booking.bookingPartners?.length > 0;

  return (
    <div className="bg-white p-6 rounded shadow">   
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Booking Overview</h2>
        <span className={`px-3 py-1 rounded text-sm font-semibold ${BookingStatusColor(booking.status)}`}>
          {booking.status}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
        <Info label="Date" value={formatDate(booking.bookingDate)} />
        <Info
          label="Time"
          value={`${formatTime(booking.startTime)} – ${formatTime(booking.endTime)}`}
        />
        <Info label="Guests" value={booking.guestCount} />
        <Info label="Amount" value={`₹${booking.totalAmount}`} />

        <div>
          <p className="text-gray-500">Partner</p>
          {isPartnerAssigned ? (
            <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">
              Assigned
            </span>
          ) : (
            <div className="space-y-1 flex gap-2">
              <span className="px-2 py-1 rounded flex items-center text-xs bg-red-100 text-red-800">
                Pending
              </span>
              <Button className="rounded-md px-4 " asChild>
                <Link href={`/admin/booking/${booking.id}/assign-partner`}>
                  Assign
                </Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const Info = ({ label, value }: any) => (
  <div>
    <p className="text-gray-500">{label}</p>
    <p className="font-medium">{value}</p>
  </div>
);
