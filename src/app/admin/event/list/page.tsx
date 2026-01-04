"use client";

import Link from "next/link";
import Image from "next/image";
import { Spinner } from "@/components/ui/spinner";
import { useEventList } from "@/hooks/admin/event/useEventList";

/* ---------------- HELPERS ---------------- */

function truncate(text: string | null | undefined, limit = 150) {
  if (!text) return "—";
  return text.length > limit
    ? text.slice(0, limit) + "..."
    : text;
}

export default function EventListPage() {
  const {
    data: events = [],
    isLoading,
    isError,
  } = useEventList();

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="flex justify-center items-center mt-20">
        <Spinner size={40} />
      </div>
    );
  }

  /* ---------------- ERROR ---------------- */
  if (isError) {
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load events
      </p>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg sm:text-xl font-semibold">
          Event Types
        </h2>

        <Link
          href="/admin/event/add"
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm text-center"
        >
          + Add Event
        </Link>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border text-center">Image</th>
              <th className="p-2 border text-left">Name</th>
              <th className="p-2 border text-left">Description</th>
              <th className="p-2 border text-center">Price</th>
              <th className="p-2 border text-center">Action</th>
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
                <tr
                  key={ev.id}
                  className="align-top hover:bg-gray-50"
                >
                  <td className="p-2 border text-center">
                    {ev.image?.url ? (
                      <Image
                        src={ev.image.url}
                        alt={ev.name}
                        width={64}
                        height={48}
                        className="object-cover rounded mx-auto"
                      />
                    ) : (
                      <span className="text-gray-400">
                        No Image
                      </span>
                    )}
                  </td>

                  <td className="p-2 border font-medium">
                    {ev.name}
                  </td>

                  <td className="p-2 border text-gray-600 max-w-xs">
                    {truncate(ev.description, 150)}
                  </td>

                  <td className="p-2 border text-center">
                    ₹{ev.price}
                  </td>

                  <td className="p-2 border text-center">
                    <Link
                      href={`/admin/event/update/${ev.id}`}
                      className="text-blue-600 font-medium hover:underline"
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

      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-4">
        {events.length === 0 ? (
          <p className="text-center text-gray-500">
            No events found.
          </p>
        ) : (
          events.map((ev: any) => (
            <div
              key={ev.id}
              className="bg-white rounded-lg shadow p-4 space-y-3"
            >
              {/* HEADER */}
              <div className="flex justify-between items-start gap-3">
                <div>
                  <p className="font-semibold text-base">
                    {ev.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    ₹{ev.price}
                  </p>
                </div>

                <Link
                  href={`/admin/event/update/${ev.id}`}
                  className="text-blue-600 text-sm font-medium"
                >
                  Edit
                </Link>
              </div>

              {/* IMAGE */}
              {ev.image?.url ? (
                <Image
                  src={ev.image.url}
                  alt={ev.name}
                  width={400}
                  height={200}
                  className="w-full h-40 object-cover rounded"
                />
              ) : (
                <div className="h-40 flex items-center justify-center bg-gray-100 rounded text-gray-400 text-sm">
                  No Image
                </div>
              )}

              {/* DESCRIPTION */}
              <p className="text-sm text-gray-600">
                {truncate(ev.description, 120)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
