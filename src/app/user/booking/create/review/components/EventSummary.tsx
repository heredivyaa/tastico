export default function EventSummary({ event }: any) {
  if (!event) return null;

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h2 className="text-xl font-semibold mb-2">Event</h2>

      <div className="flex gap-4">
        {event.image?.url && (
          <img
            src={event.image.url}
            className="w-20 h-20 rounded object-cover"
          />
        )}

        <div>
          <p className="font-medium">{event.name}</p>
          <p className="text-sm text-gray-600">{event.description}</p>
          {/* <p className="font-semibold mt-1">₹{event.price}</p> */}
        </div>
      </div>
    </div>
  );
}
