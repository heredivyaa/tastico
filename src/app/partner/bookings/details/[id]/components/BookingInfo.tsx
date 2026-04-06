import BillBreakdown from "@/components/booking/BillBreakdown";
import { formatServiceCategory } from "@/lib/formatServiceCategory";
import { Lock } from "lucide-react";

// Returns true if current time >= 3 hours before booking startTime
function canRevealContact(startTime: string | Date | null): boolean {
  if (!startTime) return false;
  const start = new Date(startTime).getTime();
  const threeHoursBefore = start - 3 * 60 * 60 * 1000;
  return Date.now() >= threeHoursBefore;
}

const HIDDEN_MSG = (
  <span className="inline-flex items-center gap-1 text-muted-foreground italic">
    <Lock size={12} /> Booking se 3 ghante pehle dikhaya jayega
  </span>
);

export default function BookingInfo({ booking }: any) {
  const customer = booking.customer?.user;
  const city = booking.city;
  const reveal = canRevealContact(booking.startTime);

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
          <Item label="Service Category" value={formatServiceCategory(booking.serviceCategory)} />
          <Item label="Settle Amount" value={`₹${booking.partnerServiceCharge?.amount ?? "-"}`} />
          <Item label="Guest Count" value={booking.guestCount} />
        </Grid>
              {/* ================= DATE & TIME ================= */}
   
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

      {/* ================= PARTNER SETTLEMENT ================= */}
      {booking.partnerServiceCharge && (
        <Section>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Partner Settlement
          </h3>

          <Grid>
            {/* hide from partner */}
            {/* <Item
              label="Service Amount (Excl. Ingredients)"
              value={`₹${booking.commissionBaseAmount ?? "-"}`}
            /> */} 

            <Item
              label="Your Settle Amount"
              value={
                <span className="font-bold text-green-600">
                  ₹{booking.partnerServiceCharge.amount}
                  {booking.partnerServiceCharge.isManualOverride && (
                    <span className="ml-2 text-[10px] bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded font-semibold">
                      Adjusted
                    </span>
                  )}
                </span>
              }
            />
          </Grid>
        </Section>
      )}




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
              className="inline-flex items-center gap-2 text-sm text-primary underline hover:underline"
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
              <span className="font-semibold">Phone:</span>{" "}
              {reveal ? customer.phone : HIDDEN_MSG}
            </p>
            <p>
              <span className="font-semibold">Email:</span>{" "}
              {reveal ? customer.email : HIDDEN_MSG}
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
