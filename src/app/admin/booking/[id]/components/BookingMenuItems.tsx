import Image from "next/image";

export default function BookingMenuItems({ items }: any) {
  return (
    <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm space-y-4">
      <h2 className="text-xl font-bold">
        Menu Items
      </h2>

      {!items.length ? (
        <p className="text-sm text-muted-foreground">
          No menu items added for this booking.
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item: any) => {
            const price = item.menuItem.price;
            const qty = item.quantity;
            const subtotal = price * qty;

            return (
              <div
                key={item.menuItemId}
                className="flex items-center justify-between gap-4 p-4 border border-border rounded-lg hover:bg-muted transition"
              >
                {/* ================= LEFT ================= */}
                <div className="flex items-center gap-4 min-w-0">
                  {/* Image */}
                  {item.menuItem.image?.url ? (
                    <Image
                      src={item.menuItem.image.url}
                      alt={item.menuItem.name}
                      width={84}
                      height={56}
                      className="rounded-md object-cover border border-border"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-md bg-muted flex items-center justify-center text-muted-foreground text-xs">
                      No Image
                    </div>
                  )}

                  {/* Name */}
                  <div className="min-w-0">
                    <p className="font-semibold truncate">
                      {item.menuItem.name}
                    </p>
                  </div>
                </div>

                {/* ================= RIGHT ================= */}
                <div className="text-right space-y-0.5">
                  <p className="font-semibold">
                    ₹{subtotal}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Qty: {qty}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
