"use client";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Event } from "@/types/event";

type Props = {
    events: Event[];
    selectedEventId: string | null;
    onSelect: (id: string | null) => void;
};

export default function EventSelectDropdown({
    events,
    selectedEventId,
    onSelect,
}: Props) {
    if (!events.length) return null;

    return (
        <div className="space-y-4 ">
            <label className="text-sm font-medium text-foreground">
                Select Event Type
            </label>

            <Select
                value={selectedEventId || ""}
                onValueChange={(value) => onSelect(value === "none" ? null : value)}
            >
                <SelectTrigger className="w-full h-12 bg-input/20 border border-primary/20">
                    <SelectValue placeholder="Choose an event type..." />
                </SelectTrigger>
                <SelectContent className="bg-background">
                    {events.map((event) => (
                        <SelectItem key={event.id} value={event.id} className="p-2">
                            <div className="flex items-center justify-between w-full gap-4 ">
                                <span className="text-semibold">{event.name}</span>
                                <span className="text-xs text-foreground italic">
                                    ₹{event.price}
                                </span>
                            </div>
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
