"use client";

import { Bell, Search } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 w-full bg-white border-b flex items-center justify-between px-3 sm:px-6">
      {/* SEARCH */}
      <div className="flex items-center bg-gray-100 rounded-md px-3 py-2 w-full max-w-[350px]">
        <Search size={16} className="text-gray-500 shrink-0" />
        <input
          placeholder="Search bookings, providers, customers..."
          className="bg-transparent outline-none ml-2 w-full text-sm"
        />
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4 ml-3">
        <button className="relative p-1 rounded-md hover:bg-gray-100">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>
    </header>
  );
}
