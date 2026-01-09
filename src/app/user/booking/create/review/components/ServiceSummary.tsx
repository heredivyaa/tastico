export default function ServiceSummary({ booking }: any) {
  return (
    <div className="bg-white rounded-lg shadow p-5 space-y-2">
      <p><strong>Service:</strong> {booking.serviceCategory.join(", ")}</p>
      <p><strong>Date:</strong> {booking.bookingDate}</p>
      <p><strong>Time:</strong> {booking.startTime} – {booking.endTime}</p>
      <p><strong>Guests:</strong> {booking.guestCount}</p>
    </div>
  );
}
