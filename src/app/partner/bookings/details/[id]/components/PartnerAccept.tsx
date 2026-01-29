import { useAcceptBooking } from "@/hooks/partner/usePartnerBookings";

export default function PartnerAccept({ booking }: any) {
  const { mutate, isPending } = useAcceptBooking();

  const isAccepted = booking.bookingPartners[0]?.accepted;
  console.log(isAccepted)
  if (isAccepted !== false) return null;

  return (
    <button
      onClick={() => mutate(booking.id)}
      disabled={isPending}
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Accept Booking
    </button>
  );
}
