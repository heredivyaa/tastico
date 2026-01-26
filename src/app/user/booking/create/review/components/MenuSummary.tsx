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
  if (!menuItems.length) return null;

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-5 space-y-4">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">
          Selected Menu
        </h2>

        <span className="text-sm text-muted-foreground">
          {menuItems.length} item{menuItems.length > 1 ? "s" : ""}
        </span>
      </div>

      {/* MENU LIST */}
      <ul className="divide-y divide-border">
        {menuItems.map((item) => (
          <MenuItemRow
            key={item.menuItemId}
            menuItemId={item.menuItemId}
            onPriceLoad={onPriceLoad}
          />
        ))}
      </ul>

      {/* TOTAL */}
      <div className="flex justify-between items-center pt-3 border-t border-border font-semibold">
        <span className="text-foreground">Menu Total</span>
        <span className="text-primary">₹{menuTotal}</span>
      </div>
    </div>
  );
}
