"use client";

import Link from "next/link";
import Image from "next/image";
import { Spinner } from "@/components/ui/spinner";
import { useEventList } from "@/hooks/admin/event/useEventList";

/* ---------------- HELPERS ---------------- */

function truncate(text: string | null | undefined, limit = 150) {
  if (!text) return "—";
  return text.length > limit
    ? text.slice(0, limit) + "…"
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
      <p className="text-center mt-10 text-error-500">
        Failed to load events
      </p>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg sm:text-xl font-semibold text-foreground">
          Event Types
        </h2>

        <Link
          href="/admin/event/add"
          className="
            inline-flex items-center justify-center
            rounded-md px-4 py-2 text-sm font-medium
            bg-primary text-primary-foreground
            hover:bg-primary/90 transition
          "
        >
          + Add Event
        </Link>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-card border border-border rounded-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="p-3 text-center text-muted-foreground">
                Image
              </th>
              <th className="p-3 text-left text-muted-foreground">
                Name
              </th>
              <th className="p-3 text-left text-muted-foreground">
                Description
              </th>
              <th className="p-3 text-center text-muted-foreground">
                Price
              </th>
              <th className="p-3 text-center text-muted-foreground">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {events.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="p-6 text-center text-muted-foreground"
                >
                  No events found
                </td>
              </tr>
            ) : (
              events.map((ev: any) => (
                <tr
                  key={ev.id}
                  className="border-t border-border hover:bg-muted/50 transition align-top"
                >
                  <td className="p-3 text-center">
                    {ev.image?.url ? (
                      <Image
                        src={ev.image.url}
                        alt={ev.name}
                        width={64}
                        height={48}
                        className="rounded object-cover mx-auto"
                      />
                    ) : (
                      <span className="text-muted-foreground text-sm">
                        No Image
                      </span>
                    )}
                  </td>

                  <td className="p-3 font-medium text-foreground">
                    {ev.name}
                  </td>

                  <td className="p-3 text-muted-foreground max-w-xs">
                    {truncate(ev.description, 150)}
                  </td>

                  <td className="p-3 text-center font-medium">
                    ₹{ev.price}
                  </td>

                  <td className="p-3 text-center">
                    <Link
                      href={`/admin/event/update/${ev.id}`}
                      className="text-primary hover:underline font-medium"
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
          <p className="text-center text-muted-foreground">
            No events found
          </p>
        ) : (
          events.map((ev: any) => (
            <div
              key={ev.id}
              className="bg-card border border-border rounded-xl p-4 space-y-3"
            >
              {/* HEADER */}
              <div className="flex justify-between items-start gap-3">
                <div>
                  <p className="font-semibold text-foreground">
                    {ev.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    ₹{ev.price}
                  </p>
                </div>

                <Link
                  href={`/admin/event/update/${ev.id}`}
                  className="text-primary text-sm font-medium hover:underline"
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
                  className="w-full h-40 object-cover rounded-lg"
                />
              ) : (
                <div className="h-40 flex items-center justify-center bg-muted rounded-lg text-muted-foreground text-sm">
                  No Image
                </div>
              )}

              {/* DESCRIPTION */}
              <p className="text-sm text-muted-foreground">
                {truncate(ev.description, 120)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
