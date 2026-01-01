import Image from "next/image";

export default function BookingMenuItems({ items }: any) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        Menu Items
      </h2>

      {!items.length ? (
        <p className="text-sm text-gray-500">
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
                key={item.id}
                className="flex items-center justify-between gap-4 p-4 border rounded-lg hover:bg-gray-50 transition"
              >
                {/* Left */}
                <div className="flex items-center gap-4 min-w-0">
                  {/* Image */}
                  {item.menuItem.image?.url ? (
                    <Image
                      src={item.menuItem.image.url}
                      alt={item.menuItem.name}
                      width={84}
                      height={56}
                      className="rounded-md object-cover border"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-md bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                      No Image
                    </div>
                  )}

                  {/* Text */}
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-800 truncate">
                      {item.menuItem.name}
                    </p>
                  </div>
                </div>

                {/* Right */}
                <div className="text-right">
                  <p className="font-semibold text-gray-800">
                    ₹{subtotal}
                  </p>
                  <p className="text-xs text-gray-500">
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
