import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { ServiceCategory,toggleServiceCategory } from "@/store/booking/booking.slice";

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
    <div className="bg-gray-50 rounded-lg border p-5 space-y-3">

      {/* SERVICES (SELECT / REMOVE) */}
      {SERVICE_LIST.map((service) => {
        const selected = isSelected(service);
        const price = selected ? serviceBreakdown[service] ?? 0 : 0;

        return (
          <div
            key={service}
            className="flex justify-between items-center"
          >
            <div>
              <p className="font-medium">
                {service} Charges
              </p>
              {selected && (
                <p className="text-sm text-gray-500">
                  ₹{price}
                </p>
              )}
            </div>

            <button
              onClick={() => toggleService(service)}
              className={`px-3 py-1 rounded text-sm font-medium
                ${
                  selected
                    ? "bg-red-100 text-red-600"
                    : "bg-green-100 text-green-600"
                }`}
            >
              {selected ? "Remove" : "Select"}
            </button>
          </div>
        );
      })}

      <hr />

      {/* GUEST CHARGES */}
      <div className="flex justify-between">
        <span>Guest Charges</span>
        <span>
          {booking.guestCount === 1
            ? "1 Guest × 100"
            : `${booking.guestCount} Guest × 60`}
        </span>
        <span>₹{guestCharges}</span>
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

      {/* TOTAL */}
      <div className="flex justify-between font-bold text-lg border-t pt-2">
        <span>Total Amount</span>
        <span>₹{totalAmount}</span>
      </div>
    </div>
  );
}

type RowProps = {
  label: string;
  value: number;
};

const Row = ({ label, value }: RowProps) => (
  <div className="flex justify-between">
    <span>{label}</span>
    <span>₹{value}</span>
  </div>
);
