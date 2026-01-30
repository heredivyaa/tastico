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
};

const SERVICE_LIST: ServiceCategory[] = [
  "CLEANER",
  "BARTENDER",
  "WAITER",
];

export default function BillBreakdown({
  serviceBreakdown,
  guestCharges,
  menuTotal,
  platformFee,
  eventPrice,
  totalAmount,
}: BillBreakdownProps) {
  const dispatch = useDispatch();
  const booking = useSelector((state: RootState) => state.booking);

  const isSelected = (service: ServiceCategory) =>
    booking.serviceCategory.includes(service);

  const toggleService = (service: ServiceCategory) => {
    dispatch(toggleServiceCategory(service));
  };

  return (
    <div className="bg-card border border-border rounded-xl p-5 space-y-4 shadow-sm">
      {/* SERVICES */}
      {SERVICE_LIST.map((service) => {
        const selected = isSelected(service);
        const price = selected ? serviceBreakdown[service] ?? 0 : 0;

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
                ${
                  selected
                    ? "bg-destructive/10 text-destructive hover:bg-destructive/20"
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

      <div className="border-t border-border pt-3 space-y-2">
        {/* GUEST CHARGES */}
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            Guest Charges
          </span>
          <span className="text-muted-foreground">
            {booking.guestCount === 1
              ? "1 Guest × ₹100"
              : `${booking.guestCount} Guests × ₹60`}
          </span>
          <span className="text-foreground font-medium">
            ₹{guestCharges}
          </span>
        </div>

        {/* MENU */}
        {menuTotal > 0 && (
          <Row label="Menu Total" value={menuTotal} />
        )}

        {/* EVENT */}
        {eventPrice > 0 && (
          <Row label="Event Charges" value={eventPrice} />
        )}

        {/* PLATFORM */}
        <Row label="Platform Fee" value={platformFee} />
      </div>

      {/* TOTAL */}
      <div className="flex justify-between font-semibold text-lg border-t border-border pt-3">
        <span>Total Amount</span>
        <span className="text-primary">
          ₹{totalAmount}
        </span>
      </div>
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
