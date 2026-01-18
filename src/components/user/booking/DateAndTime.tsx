"use client";

import {
    setBookingField,
} from "@/store/booking/booking.slice";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import TimePicker from "@/components/booking/TimePicker";
import { toast } from "react-toastify";

const ONE_DAY_IN_MS = 24 * 60 * 60 * 1000;

export function DateAndTime({ booking, dispatch }: any) {
    // 🔹 helper: validate start time
    const isStartTimeValid = (date: string, time: string) => {
        const start = new Date(`${date}T${time}`);
        const now = new Date();

        return start.getTime() - now.getTime() >= ONE_DAY_IN_MS;
    };

    return (
        <>
            {/* DATE */}
            <div className="space-y-1">
                <Label>Date</Label>
                <Input
                    type="date"
                    value={booking.bookingDate ?? ""}
                    onChange={(e) => {
                        dispatch(
                            setBookingField({
                                key: "bookingDate",
                                value: e.target.value,
                            })
                        );

                        // reset times when date changes
                        dispatch(setBookingField({ key: "startTime", value: null }));
                        dispatch(setBookingField({ key: "endTime", value: null }));
                    }}
                />
            </div>

            {/* TIME */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* START TIME */}
                <TimePicker
                    label="Start Time"
                    value={booking.startTime}
                    onChange={(time) => {
                        if (!booking.bookingDate) {
                            toast.error("Please select booking date first");
                            return;
                        }

                        if (!time) {
                            // user cleared time
                            dispatch(setBookingField({ key: "startTime", value: null }));
                            dispatch(setBookingField({ key: "endTime", value: null }));
                            return;
                        }

                        const valid = isStartTimeValid(booking.bookingDate, time);

                        if (!valid) {
                            toast.error(
                                "Booking must be done at least 24 hours before service time"
                            );
                            return;
                        }

                        dispatch(setBookingField({ key: "startTime", value: time }));
                        dispatch(setBookingField({ key: "endTime", value: null }));
                    }}
                />

                {/* END TIME */}
                <TimePicker
                    label="End Time"
                    value={booking.endTime}
                    minTime={booking.startTime}
                    onChange={(time) => {
                        if (!booking.startTime) {
                            toast.error("Please select start time first");
                            return;
                        }

                        dispatch(setBookingField({ key: "endTime", value: time }));
                    }}
                />
            </div>
        </>
    );
}
