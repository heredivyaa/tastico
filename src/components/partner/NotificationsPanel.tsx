"use client";

import React, { useEffect, useState, useCallback } from "react";
import { partnerService } from "@/services/partner.service";
import { X, Bell } from "lucide-react";
import { usePolling } from "@/app/hooks/usePolling";

export default function NotificationsPanel({ onClose }: { onClose?: () => void }) {
  const [notes, setNotes] = useState<any[]>([]);

  const load = useCallback(async () => {
    try {
      const res = await partnerService.getNotifications();
      const payload = res.data ?? res;
      const list = payload.notifications ?? payload;
      setNotes(list);
    } catch (e) {
      console.error("load notifications", e);
    }
  }, []);

  usePolling(load, 6000);

  useEffect(() => {
    load();
  }, [load]);

  async function markRead(id: string) {
    try {
      await partnerService.markNotificationRead(id);
      setNotes((prev) => prev.map(n => n.id === id ? { ...n, seen: true } : n));
    } catch (e) { console.error(e); }
  }

  return (
    <div className="fixed right-6 top-24 w-[380px] bg-card/80 backdrop-blur-xl border border-primary/10 rounded-2xl shadow-2xl z-50 animate-in slide-in-from-right-10 duration-500 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="font-bold tracking-tight text-foreground">Notifications</h3>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={load} className="text-sm text-gray-500">Refresh</button>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100"><X className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto">
        {notes.length === 0 && <p className="p-4 text-gray-500">No notifications</p>}
        {notes.map(n => (
          <div key={n.id} className={`p-4 border-b border-primary/5 flex justify-between items-start transition-colors ${n.seen ? "bg-transparent" : "bg-primary/5"}`}>
            <div>
              <div className="text-sm font-bold text-foreground">{n.title}</div>
              <div className="text-xs text-muted-foreground mt-1">{n.message}</div>
              <div className="text-[10px] text-primary/60 font-medium mt-2">{new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
            </div>
            <div className="flex flex-col items-end gap-2">
              {!n.seen && (
                <button
                  onClick={() => markRead(n.id)}
                  className="btn-primary py-1 px-3 text-[10px] rounded-full shadow-none"
                >
                  Mark Read
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
