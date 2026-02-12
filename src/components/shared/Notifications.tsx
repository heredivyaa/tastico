"use client";

import { useEffect } from "react";
import { useNotifications } from "@/hooks/notifications/useNotifications";
import GoToBackButton from "./GoToBackButton";
import { Spinner } from "@/components/ui/spinner";

export default function NotificationsPage() {
  const {
    data = [],
    isLoading,
    markAllRead,
  } = useNotifications();

  /* ---------------- AUTO MARK ALL READ ---------------- */
  useEffect(() => {
    if (data.length > 0) {
      markAllRead();
    }
  }, [data]);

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
        <div>
          <h1 className="text-xl font-bold text-foreground">
            Notifications
          </h1>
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
              className="rounded-lg border p-4 transition bg-green-900/80"
            >
              <p className="font-semibold text-foreground">
                {n.title}
              </p>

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
