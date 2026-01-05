"use client";

import { useNotifications } from "@/hooks/notifications/useNotifications";
import { Button } from "@/components/ui/button";
import GoToBackButton from "./GoToBackButton";

export default function NotificationsPage() {
    const { data, isLoading, markAllRead } = useNotifications();

    if (isLoading) return <p className="p-6">Loading...</p>;

    return (
        <div className="max-w-3xl mx-auto mt-4 p-6 space-y-4 bg-white rounded-lg shadow">
            <GoToBackButton/>
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-bold">Notifications</h1>
                <Button
                    variant="outline"
                    onClick={() => markAllRead()}
                >
                    Mark all as read
                </Button>
            </div>

            {data?.length === 0 && (
                <p className="text-gray-500">No notifications</p>
            )}

            {data?.map((n: any) => (
                <div
                    key={n.id}
                    className={`p-4 rounded-lg border ${n.seen ? "bg-white" : "bg-red-50 border-red-200"
                        }`}
                >
                    <p className="font-semibold">{n.title}</p>
                    <p className="text-sm text-gray-600">{n.message}</p>
                    <p className="text-xs text-gray-400 mt-1">
                        {new Date(n.createdAt).toLocaleString()}
                    </p>
                </div>
            ))}
        </div>
    );
}
