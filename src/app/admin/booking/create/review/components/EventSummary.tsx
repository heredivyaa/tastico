export default function EventSummary({ event }: any) {
  if (!event) return null;

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-5 space-y-3">
      <h2 className="text-lg font-semibold text-foreground">
        Event Summary
      </h2>

      <div className="flex items-start gap-4">
        {event.image?.url && (
          <img
            src={event.image.url}
            alt={event.name}
            className="w-20 h-20 rounded-lg object-cover border border-border"
          />
        )}

        <div className="space-y-1">
          <p className="font-medium text-foreground">
            {event.name}
          </p>

          {event.description && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {event.description}
            </p>
          )}

          {/* Price intentionally hidden for review page consistency */}
          {/* <p className="font-semibold text-primary mt-1">₹{event.price}</p> */}
        </div>
      </div>
    </div>
  );
}
