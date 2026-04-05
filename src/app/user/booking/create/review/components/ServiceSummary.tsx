import { formatServiceCategories } from "@/lib/formatServiceCategory";

export default function ServiceSummary({ booking }: any) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-3">
      <h2 className="text-lg font-semibold text-foreground">
        Service Summary
      </h2>

      <div className="space-y-1 text-sm">
        <p className="text-muted-foreground">
          <span className="font-medium text-foreground">Service:</span>{" "}
          {formatServiceCategories(booking.serviceCategory)}
        </p>

        <p className="text-muted-foreground">
          <span className="font-medium text-foreground">Date:</span>{" "}
          {booking.bookingDate}
        </p>

        <p className="text-muted-foreground">
          <span className="font-medium text-foreground">Arrival Time:</span>{" "}
          {booking.startTime}
        </p>

        <p className="text-muted-foreground">
          <span className="font-medium text-foreground">End Time:</span>{" "}
          {booking.endTime}
        </p>

        <p className="text-muted-foreground">
          <span className="font-medium text-foreground">Guests:</span>{" "}
          {booking.guestCount}
        </p>
      </div>
    </div>
  );
}
