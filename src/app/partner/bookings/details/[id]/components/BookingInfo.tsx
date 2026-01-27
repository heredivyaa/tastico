import BillBreakdown from "@/components/booking/BillBreakdown";

export default function BookingInfo({ booking }: any) {
  const customer = booking.customer?.user;
  const city = booking.city;

  return (
    <div className="card space-y-2 w-full max-w-3xl">
      {/* HEADER */}
      <div className="border-b border-border pb-3">
        <h2 className="text-xl font-bold text-foreground">
          Booking Details
        </h2>
      </div>

      {/* ================= BASIC INFO ================= */}
      <Section>
        <Grid>
          <Item label="Booking ID" value={booking.id} />
          <Item label="Status" value={booking.status} />
          <Item label="Service Category" value={booking.serviceCategory} />
          <Item label="Total Amount" value={`₹${booking.totalAmount}`} />
          <Item label="Guest Count" value={booking.guestCount} />
          <Item
            label="Choose Staff"
            value={booking.chooseStaff ? "Yes" : "No"}
          />
        </Grid>
      </Section>

      <BillBreakdown bill={booking?.billBreakdown} />

      {/* ================= DATE & TIME ================= */}
      <Section>
        <Grid>
          <Item
            label="Booking Date"
            value={new Date(booking.bookingDate).toDateString()}
          />
          <Item
            label="Time"
            value={`${new Date(
              booking.startTime
            ).toLocaleTimeString()} – ${new Date(
              booking.endTime
            ).toLocaleTimeString()}`}
          />
        </Grid>
      </Section>

      {/* ================= LOCATION ================= */}
      <Section>
        <div className="space-y-2 text-sm text-foreground">
          <div className="flex gap-2">
            <span className="font-semibold">Address:</span>
            <span>
              {booking.addressLine1}
              {booking.addressLine2 && `, ${booking.addressLine2}`}
            </span>
          </div>

          {city && (
            <p>
              <span className="font-semibold">City:</span>{" "}
              {city.name}, {city.district}, {city.state}
            </p>
          )}

          {booking.latitude && booking.longitude && (
            <a
              href={`https://www.google.com/maps?q=${booking.latitude},${booking.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
            >
              Open in Google Maps
            </a>
          )}
        </div>
      </Section>

      {/* ================= CUSTOMER INFO ================= */}
      {customer && (
        <Section>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Customer Info
          </h3>

          <div className="space-y-1 text-sm text-foreground">
            <p>
              <span className="font-semibold">Name:</span> {customer.name}
            </p>
            <p>
              <span className="font-semibold">Email:</span> {customer.email}
            </p>
            <p>
              <span className="font-semibold">Phone:</span> {customer.phone}
            </p>
          </div>
        </Section>
      )}

      {/* ================= NOTES ================= */}
      {(booking.bookingNotes || booking.specialInstructions) && (
        <Section>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Notes
          </h3>

          <div className="space-y-2 text-sm text-foreground">
            {booking.bookingNotes && (
              <p>
                <span className="font-semibold">Booking Notes:</span>{" "}
                {booking.bookingNotes}
              </p>
            )}

            {booking.specialInstructions && (
              <p>
                <span className="font-semibold">
                  Special Instructions:
                </span>{" "}
                {booking.specialInstructions}
              </p>
            )}
          </div>
        </Section>
      )}
    </div>
  );
}

/* ================= REUSABLE UI HELPERS ================= */

function Section({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      {children}
    </div>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-foreground">
      {children}
    </div>
  );
}

function Item({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <p>
      <span className="font-semibold">{label}:</span> {value}
    </p>
  );
}
