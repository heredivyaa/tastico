"use client";

import { useState } from "react";
import { BookingStatusColor } from "@/components/shared/BookingStatusColor";
import { Spinner } from "@/components/ui/spinner";
import { usePartnerBookings } from "@/hooks/partner/usePartnerBookings";
import { MapPin, Search, X, CalendarIcon, Copy, Check, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";

// Reveals contact info 3 hours before booking start
function canRevealContact(startTime: string | Date | null): boolean {
  if (!startTime) return false;
  const start = new Date(startTime).getTime();
  return Date.now() >= start - 3 * 60 * 60 * 1000;
}

function CopyIdButton({ id }: { id: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        navigator.clipboard.writeText(id);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      title="Copy full booking ID"
      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition"
    >
      <span className="font-mono">{id.slice(0, 8).toUpperCase()}...</span>
      {copied ? <Check size={11} className="text-green-500" /> : <Copy size={11} />}
    </button>
  );
}

export default function PartnerBookingsPage() {
  const router = useRouter();

  // Filter state
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState<Date | undefined>();
  const [toDate, setToDate] = useState<Date | undefined>();
  const [status, setStatus] = useState("");

  const { data = [], isLoading } = usePartnerBookings({
    search,
    fromDate: fromDate?.toISOString(),
    toDate: toDate?.toISOString(),
    status,
  });

  const clearFilters = () => {
    setSearch("");
    setFromDate(undefined);
    setToDate(undefined);
    setStatus("");
  };

  const hasFilters = !!search || !!fromDate || !!toDate || !!status;

  /* ---------------- LOADING ---------------- */
  if (isLoading) {
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-1 sm:mx-auto space-y-6 card">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold">My Bookings</h1>
        <span className="text-sm text-muted-foreground">
          Showing: {data.length} booking{data.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 items-center">
        {/* Search: name or booking ID */}
        <div className="relative">
          <Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or Booking ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 w-[260px]"
          />
        </div>

        {/* Status filter */}
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-[170px]">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent className="bg-card">
            <SelectItem value="CONFIRMED">Confirmed</SelectItem>
            <SelectItem value="REACHED">Reached</SelectItem>
            <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
            <SelectItem value="PAYMENT_PENDING">Payment Pending</SelectItem>
          </SelectContent>
        </Select>

        {/* From date */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-[150px] justify-start text-sm font-normal">
              <CalendarIcon size={14} className="mr-2 text-muted-foreground" />
              {fromDate ? format(fromDate, "dd MMM yyyy") : "From date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0 w-auto bg-card" align="start">
            <Calendar mode="single" selected={fromDate} onSelect={setFromDate} initialFocus />
          </PopoverContent>
        </Popover>

        {/* To date */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-[150px] justify-start text-sm font-normal">
              <CalendarIcon size={14} className="mr-2 text-muted-foreground" />
              {toDate ? format(toDate, "dd MMM yyyy") : "To date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0 w-auto bg-card" align="start">
            <Calendar mode="single" selected={toDate} onSelect={setToDate} initialFocus />
          </PopoverContent>
        </Popover>

        {/* Clear filters */}
        {hasFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
            <X size={14} className="mr-1" /> Clear
          </Button>
        )}
      </div>

      {/* Empty State */}
      {data.length === 0 && (
        <div className="bg-background rounded-xl p-10 text-center text-muted-foreground">
          {hasFilters ? "No bookings match your filters" : "No bookings assigned yet"}
        </div>
      )}

      {/* Booking Cards */}
      <div className="space-y-4">
        {data.map((b: any) => {
          return (
            <div
              key={b.id}
              className="group card hover:shadow-md transition cursor-pointer"
              onClick={() => router.push(`/partner/bookings/details/${b.id}`)}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                {/* Left */}
                <div className="space-y-1">
                  <div className="flex gap-2 items-center">
                    <p className="text-lg font-semibold text-foreground">
                      {b?.customer?.user?.name ?? "Unknown Customer"}
                    </p>

                    <a
                      href={
                        b?.latitude && b?.longitude
                          ? `https://www.google.com/maps?q=${b.latitude},${b.longitude}`
                          : "#"
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-sm text-green-600 flex font-bold items-center gap-1 hover:text-green-800"
                    >
                      <MapPin size={14} />
                      {b?.city?.name ?? "Unknown City"}
                    </a>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    📞{" "}
                    {canRevealContact(b?.startTime)
                      ? b?.customer?.user?.phone ?? "N/A"
                      : <span className="inline-flex items-center gap-1 italic"><Lock size={11} /> 3 ghante pehle dikhega</span>}
                  </p>
                </div>

                {/* Middle */}
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>
                    {b?.startTime ? new Date(b.startTime).toLocaleString() : "—"}
                  </p>
                  <p className="flex items-center gap-1">
                    <span>Booking ID:</span>
                    <CopyIdButton id={b.id} />
                  </p>
                </div>

                {/* Right */}
                <div className="flex flex-col items-start sm:items-end gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${BookingStatusColor(b.status)}`}>
                    {b.status.replaceAll("_", " ")}
                  </span>
                  <p className="text-lg font-bold text-foreground">
                    Settle Amount: ₹{b.settleAmount}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
