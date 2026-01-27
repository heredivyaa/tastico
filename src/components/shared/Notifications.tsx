"use client";

import { useNotifications } from "@/hooks/notifications/useNotifications";
import { Button } from "@/components/ui/button";
import GoToBackButton from "./GoToBackButton";
import { Spinner } from "@/components/ui/spinner";

export default function NotificationsPage() {
    const { data = [], isLoading, markAllRead } = useNotifications();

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
                        Notifications
                    </h1>

                    <Button onClick={() => markAllRead()}>
                        Mark all as read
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
                ${n.seen
                                    ? "bg-card border-border"
                                    : "bg-error/10 border-error/30"
                                }
              `}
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
