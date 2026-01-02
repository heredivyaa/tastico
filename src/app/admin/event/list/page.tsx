"use client";

import Link from "next/link";
import Image from "next/image";
import { Spinner } from "@/components/ui/spinner";

import { useEventList } from "@/hooks/admin/event/useEventList";

export default function EventListPage() {
  const {
    data: events = [],
    isLoading,
    isError,
  } = useEventList();



  function truncate(text: string | null | undefined, limit = 150) {
    if (!text) return "—";
    return text.length > limit
      ? text.slice(0, limit) + "..."
      : text;
  }

  // ---------------- LOADING ----------------
  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-20">
        <Spinner size={40} />
      </div>
    );
  }

  // ---------------- ERROR ----------------
  if (isError) {
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load events
      </p>
    );
  }



  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        Event Types
      </h2>

      <div className="mb-4 flex justify-end">
        <Link
          href="/admin/event/add"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Event
        </Link>
      </div>

      <table className="w-full border bg-amber-100">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {events.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="p-4 text-center text-gray-500"
              >
                No events found.
              </td>
            </tr>
          ) : (
            events.map((ev: any) => (
              <tr key={ev.id} className="align-top">
                <td className="p-2 border border-black">
                  {ev.image?.url ? (
                    <Image
                      src={ev.image.url}
                      alt={ev.name}
                      width={64}
                      height={48}
                      className="object-cover rounded"
                    />
                  ) : (
                    <span className="text-gray-400">
                      No Image
                    </span>
                  )}
                </td>

                <td className="p-2 border font-medium border-black">
                  {ev.name}
                </td>

                <td className="p-2 border text-gray-600 max-w-xs border-black">
                  {truncate(ev.description, 150)}
                </td>


                <td className="p-2 border border-black">
                  ₹{ev.price}
                </td>

                <td className="p-2 border border-black">
                  <Link
                    href={`/admin/event/update/${ev.id}`}
                    className="text-blue-600 underline"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
