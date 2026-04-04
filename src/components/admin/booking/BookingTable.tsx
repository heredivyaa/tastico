"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookingStatusColor } from "@/components/shared/BookingStatusColor";
import { formatServiceCategory } from "@/lib/formatServiceCategory";
import { Copy, Check } from "lucide-react";

const formatDate = (date: string | Date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatTime = (date: string | Date) =>
  new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

function CopyIdButton({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent row click navigation
    navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex items-center gap-1.5 font-mono text-xs">
      <span className="text-muted-foreground">{id.slice(0, 8).toUpperCase()}...</span>
      <button
        onClick={handleCopy}
        title="Copy full booking ID"
        className="p-0.5 rounded hover:bg-muted transition text-muted-foreground hover:text-foreground"
      >
        {copied ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
      </button>
    </div>
  );
}

export default function BookingTable({ data }: { data: any[] }) {
  const router = useRouter();

  return (
    <div className="hidden md:block bg-card border border-border rounded-xl shadow-sm overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead className="bg-muted">
          <tr>
            <th className="p-3 text-left">Booking ID</th>
            <th className="p-3 text-left">Customer</th>
            <th className="p-3 text-center">Date & Time</th>
            <th className="p-3 text-center">Service</th>
            <th className="p-3 text-center">Assigned</th>
            <th className="p-3 text-center">Status</th>
            <th className="p-3 text-center">Amount</th>
          </tr>
        </thead>

        <tbody>
          {data.map((b) => {
            const isAssigned = b.bookingPartners?.length > 0;

            return (
              <tr
                key={b.id}
                onClick={() => router.push(`/admin/booking/${b.id}`)}
                className="cursor-pointer card transition"
              >
                {/* BOOKING ID */}
                <td className="p-3">
                  <CopyIdButton id={b.id} />
                </td>

                {/* CUSTOMER */}
                <td className="p-3">
                  <div className="font-medium">{b.customer.user.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {b.customer.user.phone}
                  </div>
                </td>

                {/* DATE & TIME */}
                <td className="p-3 text-center text-xs">
                  <div className="font-medium">{formatDate(b.bookingDate)}</div>
                  <div className="text-muted-foreground">
                    {formatTime(b.startTime)} – {formatTime(b.endTime)}
                  </div>
                </td>

                {/* SERVICE */}
                <td className="p-3 text-center">{formatServiceCategory(b.serviceCategory)}</td>

                {/* ASSIGNED */}
                <td className={`p-3 text-center text-xs ${
                  isAssigned
                    ? "bg-success-500/15 text-green-600"
                    : "bg-error-500/15 text-orange-500"
                }`}>
                  <span className="px-2 py-1 rounded font-bold">
                    {isAssigned ? "Yes" : "No"}
                  </span>
                </td>

                {/* STATUS */}
                <td className="p-3 text-center">
                  <span className={`px-2 py-1 rounded text-xs ${BookingStatusColor(b.status)}`}>
                    {b.status}
                  </span>
                </td>

                {/* AMOUNT */}
                <td className="p-3 text-center font-medium">₹{b.totalAmount}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
