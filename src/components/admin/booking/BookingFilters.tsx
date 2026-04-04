"use client";

import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";

interface BookingFiltersProps {
  status: string;
  assigned: string;
  search: string;
  fromDate?: Date;
  toDate?: Date;
  setStatus: (v: string) => void;
  setAssigned: (v: string) => void;
  setSearch: (v: string) => void;
  setFromDate: (d?: Date) => void;
  setToDate: (d?: Date) => void;
}

export default function BookingFilters({
  status,
  assigned,
  search,
  fromDate,
  toDate,
  setStatus,
  setAssigned,
  setSearch,
  setFromDate,
  setToDate,
}: BookingFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      <div className="flex gap-2">
        {/* STATUS */}
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent className="bg-primary-foreground">
            <SelectItem value="PAYMENT_PENDING">Payment Pending</SelectItem>
            <SelectItem value="PAYMENT_FAILED">Payment Failed</SelectItem>
            <SelectItem value="CONFIRMED">Confirmed</SelectItem>
            <SelectItem value="REACHED">Reached</SelectItem>
            <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
            <SelectItem value="COMPLETED">Completed</SelectItem>
            <SelectItem value="CANCELLED">Cancelled</SelectItem>
          </SelectContent>
        </Select>

        {/* ASSIGNED */}
        <Select value={assigned} onValueChange={setAssigned}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent className="bg-primary-foreground">
            <SelectItem value="true">Assigned</SelectItem>
            <SelectItem value="false">Unassigned</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        {/* FROM DATE */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-[160px] justify-start">
              {fromDate ? format(fromDate, "dd MMM yyyy") : "From date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0 bg-primary-foreground" >
            <Calendar
              mode="single"
              selected={fromDate}
              onSelect={setFromDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        {/* TO DATE */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-[160px] justify-start">
              {toDate ? format(toDate, "dd MMM yyyy") : "To date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0 bg-primary-foreground">
            <Calendar
              mode="single"
              selected={toDate}
              onSelect={setToDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* SEARCH */}
      <Input
        placeholder="Search by name, phone or Booking ID"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-[280px]"
      />
    </div>
  );
}
