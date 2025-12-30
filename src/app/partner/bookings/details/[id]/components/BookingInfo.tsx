export default function BookingInfo({ booking }: any) {
  const customer = booking.customer?.user;
  const city = booking.city;

  return (
    <div className="border rounded-lg p-5 space-y-4 bg-gray-100 mt-5">
      <h2 className="text-xl font-bold border-b pb-2">
        Booking Details
      </h2>

      {/* ================= BASIC INFO ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm bg-white p-6 rounded-2xl">
        <p><b>Booking ID:</b> {booking.id}</p>
        <p><b>Status:</b> {booking.status}</p>

        <p>
          <b>Service Category:</b> {booking.serviceCategory}
        </p>

        <p>
          <b>Total Amount:</b> ₹{booking.totalAmount}
        </p>

        <p>
          <b>Guest Count:</b> {booking.guestCount}
        </p>

        <p>
          <b>Choose Staff:</b>{" "}
          {booking.chooseStaff ? "Yes" : "No"}
        </p>
      </div>

      {/* ================= DATE & TIME ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm bg-white p-6 rounded-2xl">
        <p>
          <b>Booking Date:</b>{" "}
          {new Date(booking.bookingDate).toDateString()}
        </p>

        <p>
          <b>Time:</b>{" "}
          {new Date(booking.startTime).toLocaleTimeString()} –{" "}
          {new Date(booking.endTime).toLocaleTimeString()}
        </p>
      </div>

      {/* ================= LOCATION ================= */}
      <div className="space-y-1 text-sm bg-white p-6 rounded-2xl">
        <div className="flex gap-2">
          <p><b>Address:</b></p>
          <p>
            {booking.addressLine1}
            {booking.addressLine2 && `, ${booking.addressLine2}`}
          </p>
        </div>

        {city && (
          <p>
            <b>City:</b> {city.name}, {city.district}, {city.state}
          </p>
        )}

        {booking.latitude && booking.longitude && (
          <a
            href={`https://www.google.com/maps?q=${booking.latitude},${booking.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline"
          >
            Open in Google Maps
          </a>
        )}

      </div>

      {/* ================= CUSTOMER INFO ================= */}
      {customer && (
        <div className="border-t pt-4 space-y-1 text-sm bg-white p-6 rounded-2xl">
          <h3 className="font-semibold text-lg">Customer Info</h3>

          <p><b>Name:</b> {customer.name}</p>
          <p><b>Email:</b> {customer.email}</p>
          <p><b>Phone:</b> {customer.phone}</p>
        </div>
      )}

      {/* ================= NOTES ================= */}
      {(booking.bookingNotes || booking.specialInstructions) && (
        <div className="border-t pt-4 space-y-1 text-sm bg-white p-6 rounded-2xl">
          <h3 className="font-semibold text-lg">Notes</h3>

          {booking.bookingNotes && (
            <p><b>Booking Notes:</b> {booking.bookingNotes}</p>
          )}

          {booking.specialInstructions && (
            <p>
              <b>Special Instructions:</b>{" "}
              {booking.specialInstructions}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
