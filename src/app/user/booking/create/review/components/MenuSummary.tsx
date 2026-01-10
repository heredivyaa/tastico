import MenuItemRow from "@/components/booking/MenuItemRow";

interface MenuSummaryProps {
  menuItems: { menuItemId: string }[];
  menuTotal: number;
  onPriceLoad: (id: string, price: number) => void;
}

export default function MenuSummary({
  menuItems,
  menuTotal,
  onPriceLoad,
}: MenuSummaryProps) {
  return (
    <div className="bg-white rounded-lg shadow p-5 space-y-4">
      <h2 className="text-xl font-semibold">Selected Menu</h2>

      <ul className="divide-y">
        {menuItems.map((item) => (
          <MenuItemRow
            key={item.menuItemId}
            menuItemId={item.menuItemId}
            onPriceLoad={onPriceLoad}
          />
        ))}
      </ul>

      <div className="flex justify-between font-medium pt-2">
        <span>Menu Total</span>
        <span>₹{menuTotal}</span>
      </div>
    </div>
  );
}
