"use client";

import { useNotifications } from "@/hooks/notifications/useNotifications";
import { Button } from "@/components/ui/button";
import GoToBackButton from "./GoToBackButton";
import { Spinner } from "@/components/ui/spinner";

export default function NotificationsPage() {
  const {
    data = [],
    isLoading,
    markAllRead,
    markReadById,
    isMarkingAllRead,
    isMarkingOneRead,
  } = useNotifications();

  /* ---------------- UNSEEN COUNT ---------------- */
  const unseenCount = data.filter((n: any) => !n.seen).length;

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size={40} />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-6 p-6 space-y-4">
      <div className="card space-y-4">
        <GoToBackButton />

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">
            Notifications{" "}
            <span className="text-sm text-muted-foreground">
              ({unseenCount} unread)
            </span>
          </h1>

          <Button
            onClick={() => markAllRead()}
            disabled={isMarkingAllRead || unseenCount === 0}
          >
            {isMarkingAllRead ? "Marking..." : "Mark all as read"}
          </Button>
        </div>

        {/* EMPTY */}
        {data.length === 0 && (
          <p className="text-muted-foreground text-sm">
            No notifications
          </p>
        )}

        {/* LIST */}
        <div className="space-y-3">
          {data.map((n: any) => (
            <div
              key={n.id}
              className={`
                rounded-lg border p-4 transition
                ${n.seen ? "bg-green-900/80" : "card"}
              `}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-foreground">
                  {n.title}
                </p>

                {!n.seen && (
                  <button
                    onClick={() => markReadById(n.id)}
                    disabled={isMarkingOneRead}
                    className="text-xs px-2 py-1 rounded bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50"
                  >
                    Mark Read
                  </button>
                )}
              </div>

              <p className="text-sm text-muted-foreground">
                {n.message}
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {new Date(n.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
