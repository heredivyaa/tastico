"use client";

import { Bell, Search } from "lucide-react";
import Image from "next/image";

export default function Topbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      {/* Search */}
      <div className="flex items-center bg-gray-100 rounded-md px-3 py-2 w-[350px]">
        <Search size={16} className="text-gray-500" />
        <input
          placeholder="Search bookings, providers, customers..."
          className="bg-transparent outline-none ml-2 w-full text-sm"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <button className="relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

      </div>
    </header>
  );
}
