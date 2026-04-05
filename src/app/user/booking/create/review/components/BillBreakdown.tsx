import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  ServiceCategory,
  toggleServiceCategory,
} from "@/store/booking/booking.slice";

type BillBreakdownProps = {
  serviceBreakdown: Record<string, number>;
  guestCharges: number;
  menuTotal: number;
  platformFee: number;
  eventPrice: number;
  totalAmount: number;
  discount?: number;
  couponCode?: string;
};

const SERVICE_LIST: ServiceCategory[] = [
  "CLEANER",
  // "BARTENDER",
  "WAITER",
  // "SINGER" - handled separately
];

export default function BillBreakdown({
  serviceBreakdown,
  guestCharges,
  menuTotal,
  platformFee,
  eventPrice,
  totalAmount,
  discount = 0,
  couponCode,
}: BillBreakdownProps) {
  const dispatch = useDispatch();
  const booking = useSelector((state: RootState) => state.booking);

  const isSinger =
    booking.serviceCategory.includes("SINGER");

  const isSelected = (service: ServiceCategory) =>
    booking.serviceCategory.includes(service);

  const toggleService = (service: ServiceCategory) => {
    // ❌ If Singer selected, block toggling
    if (isSinger) return;

    dispatch(toggleServiceCategory(service));
  };

  const finalAmount = Math.max(0, totalAmount - discount);

  return (
    <div className="card p-5 space-y-4">

      {/* SERVICES — Hidden if Singer selected */}
      {!isSinger &&
        SERVICE_LIST.map((service) => {
          const selected = isSelected(service);
          const price = selected
            ? serviceBreakdown[service] ?? 0
            : 0;

          return (
            <div
              key={service}
              className="flex justify-between items-center"
            >
              <div>
                <p className="font-medium text-foreground">
                  {service} Charges
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleService(service)}
                  className={`
                    px-3 py-1 rounded-md text-sm font-medium transition
                    ${selected
                      ? "bg-[var(--error-500)]/10 text-[var(--error-500)] hover:bg-[var(--error-500)]/20"
                      : "bg-primary/10 text-primary hover:bg-primary/20"
                    }
                  `}
                >
                  {selected ? "Remove" : "Select"}
                </button>

                {selected && (
                  <p className="text-sm text-muted-foreground">
                    ₹{price}
                  </p>
                )}
              </div>
            </div>
          );
        })}

      {/* BILL SECTION */}
      <div className="border-t border-border pt-3 space-y-2">

        {/* Guest Charges — hide if 0 */}
        {guestCharges > 0 && (
          <Row label="Guest Charges" value={guestCharges} />
        )}

        {/* Menu */}
        {menuTotal > 0 && (
          <Row label="Menu Total" value={menuTotal} />
        )}

        {/* Event */}
        {eventPrice > 0 && (
          <Row label="Event Charges" value={eventPrice} />
        )}

        {/* Platform */}
        <Row label="Platform Fee" value={platformFee} />

        {/* Discount */}
        {discount > 0 && (
          <div className="flex justify-between text-sm text-[var(--success-500)] font-medium">
            <span>Coupon ({couponCode})</span>
            <span>- ₹{discount}</span>
          </div>
        )}
      </div>

      {/* TOTAL */}
      <div className="flex justify-between font-semibold text-lg border-t border-border pt-3">
        <span className="text-foreground">Total Amount</span>
        <span className="text-primary">
          ₹{finalAmount}
        </span>
      </div>
      {(booking.serviceCategory.includes("WAITER") || booking.serviceCategory.includes("CLEANER")) && (
        <p className="text-xs text-muted-foreground text-center font-medium mt-1">
          Service duration will be 4 hours
        </p>
      )}
    </div>
  );
}

type RowProps = {
  label: string;
  value: number;
};

const Row = ({ label, value }: RowProps) => (
  <div className="flex justify-between text-sm">
    <span className="text-muted-foreground">
      {label}
    </span>
    <span className="text-foreground font-medium">
      ₹{value}
    </span>
  </div>
);
