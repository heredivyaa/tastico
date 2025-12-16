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
    <div className="fixed right-6 top-20 w-[360px] bg-white border rounded-lg shadow-lg z-50">
      <div className="flex items-center justify-between px-4 py-2 border-b">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-[#800020]" />
          <h3 className="font-semibold">Notifications</h3>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={load} className="text-sm text-gray-500">Refresh</button>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100"><X className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto">
        {notes.length === 0 && <p className="p-4 text-gray-500">No notifications</p>}
        {notes.map(n => (
          <div key={n.id} className={`p-3 border-b flex justify-between items-start ${n.seen ? "bg-white" : "bg-[#fff6f6]"}`}>
            <div>
              <div className="text-sm font-medium">{n.title}</div>
              <div className="text-xs text-gray-500">{n.message}</div>
              <div className="text-xs text-gray-400 mt-1">{new Date(n.createdAt).toLocaleString()}</div>
            </div>
            <div className="flex flex-col items-end gap-2">
              {!n.seen && <button onClick={() => markRead(n.id)} className="text-xs px-2 py-1 bg-[#800020] text-white rounded">Mark</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
