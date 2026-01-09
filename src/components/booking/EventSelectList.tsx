import { cn } from "@/lib/utils";
import { Event } from "@/types/event";

type Props = {
  events: Event[];
  selectedEventId: string | null;
  onSelect: (id: string | null) => void;
};

export default function EventSelectList({
  events,
  selectedEventId,
  onSelect,
}: Props) {
  if (!events.length) return null;

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Select Event</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {events.map((event) => {
          const isSelected = selectedEventId === event.id;

          return (
            <div
              key={event.id}
              onClick={() =>
                onSelect(isSelected ? null : event.id)
              }
              className={cn(
                "border rounded-lg p-4 cursor-pointer transition",
                isSelected
                  ? "border-primary bg-primary/10"
                  : "hover:border-gray-300"
              )}
            >
              <div className="flex gap-3">
                {event.image?.url && (
                  <img
                    src={event.image.url}
                    alt={event.name}
                    className="w-16 h-16 rounded object-cover"
                  />
                )}

                <div className="flex-1">
                  <p className="font-medium">{event.name}</p>
                  <p className="text-sm text-muted-foreground">
                    ₹{event.price}
                  </p>
                </div>

                {isSelected && (
                  <span className="text-primary font-semibold">
                    Selected
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
