"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { CalendarCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FloatingCTAProps {
    role?: string;
}

const FloatingCTA = ({ role }: FloatingCTAProps) => {
    const [isWidgetVisible, setIsWidgetVisible] = useState(false); // Controls if the *whole widget* (icon) is visible
    const [isBubbleOpen, setIsBubbleOpen] = useState(false); // Controls if the *bubble* is open
    const [isClosed, setIsClosed] = useState(false); // Controls if user manually closed everything irrevocably
    const [isMounted, setIsMounted] = useState(false);

    const router = useRouter();
    const pathname = usePathname();

    const STORAGE_KEY = "floating_cta_shown";

    // Widget Appearance Logic (Timers, Exit Intent)
    useEffect(() => {
        setIsMounted(true);

        // Don't show on booking page OR if user is ADMIN/SUPER_ADMIN
        if (pathname === "/user/booking/create" || role === "ADMIN" || role === "SUPER_ADMIN") return;

        if (localStorage.getItem(STORAGE_KEY)) {
            // If already shown before, we might still want to show the ICON, just not auto-open the bubble?
            // Or user intends logic: "show icon" -> always show icon?
            // User's code said: if (localStorage.getItem(STORAGE_KEY)) return; -> this effectively hid the *whole widget* forever after one show.
            // I will assume for "Always show icon" requirement, we shouldn't hide it forever. 
            // But to respect user's previous code, maybe they meant "Don't auto-popup". 
            // Let's make the ICON always appear after mount, but BUBBLE only opens on click or refined logic.
            // Actually, let's stick to the user's manual logic for *slide-in* of the widget, but maybe relax the "return" so the icon is reachable.
            // REVISION: The user said "make like show icon when click on icon the open text model". 
            // Implies Icon should be there. 
            // I will make the widget (Icon) appear immediately (or after short delay) and STAY there.
            // The timers/exit intent might be for *auto-opening* the bubble?
            // So simplified:
            // 1. Icon always slides in.
            // 2. Click Icon -> Toggle Bubble.
            setIsWidgetVisible(true);
            return;
        }

        // Default: Show widget immediately/quickly
        setTimeout(() => {
            setIsWidgetVisible(true);
            localStorage.setItem(STORAGE_KEY, "true");
        }, 1000);

        // Auto-open logic could go here if requested, but user asked for "click on icon open text model".
        // So default bubble state is closed.

    }, [pathname, role]);


    const handleBooking = () => {
        router.push("/user/booking/create");
    };

    const toggleBubble = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsBubbleOpen((prev) => !prev);
    }

    const handleCloseWidget = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsWidgetVisible(false);
        setTimeout(() => setIsClosed(true), 400);
    };

    const handleCloseBubble = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsBubbleOpen(false);
    }

    if (!isMounted || pathname === "/user/booking/create" || isClosed || role === "ADMIN" || role === "SUPER_ADMIN")
        return null;

    return (
        <div
            className={cn(
                "fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col-reverse sm:flex-row items-end sm:items-center gap-3 sm:gap-4",
                "transition-all duration-500 ease-in-out",
                isWidgetVisible
                    ? "translate-x-0 opacity-100"
                    : "translate-x-[120%] opacity-0"
            )}
        >
            {/* Icon Button */}
            <button
                onClick={toggleBubble}
                className="bg-blue-600 p-3 sm:p-4 rounded-full shadow-xl text-white
          hover:scale-110 active:scale-95 transition-transform duration-300
          animate-pulse z-50"
                aria-label="Toggle Booking Info"
            >
                <CalendarCheck size={22} />
            </button>

            {/* Bubble */}
            <div
                onClick={handleBooking} // Clicking bubble body still books
                className={cn(
                    "relative cursor-pointer bg-gradient-to-r from-blue-500 to-blue-700 backdrop-blur-sm ring-1 ring-white/20 p-4 sm:p-5 rounded-2xl shadow-2xl w-[85vw] sm:w-auto max-w-[280px] sm:max-w-[320px] transition-all duration-300 origin-bottom-right sm:origin-right",
                    isBubbleOpen
                        ? "scale-100 opacity-100 visible"
                        : "scale-90 opacity-0 invisible absolute right-0 bottom-16 sm:bottom-auto sm:right-20 pointer-events-none"
                    // Positioning when hidden to animate from icon roughly
                )}
            >
                {/* Triangle pointer (desktop only) */}
                <div
                    className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 w-0 h-0
            border-t-[8px] border-t-transparent
            border-l-[10px] border-l-blue-700
            border-b-[8px] border-b-transparent"
                // Changed from Left to Right border mostly because flex-row-reverse logic 
                // Wait, standard row: Icon (left/right?)
                // Layout: flex-col-reverse (mobile) / flex-row (desktop)
                // Code above has Icon FIRST in DOM. 
                // Flex row: Icon -> Bubble. 
                // If Icon is on Right of screen, usually Icon is Rightmost element.
                // So structure should be: Bubble -> Icon (Flex Row).
                // Current code: Icon -> Bubble. 
                // If `items-end`, and `flex-col-reverse`:
                // Mobile: Bottom=Icon, Top=Bubble. Correct.
                // Desktop `sm:flex-row`: Left=Icon, Right=Bubble.
                // Position: Fixed Bottom Right.
                // If Icon is Left and Bubble Right -> Icon is further from screen edge? 
                // Usually floating buttons are rightmost.
                // So Desktop should probably be [Bubble] [Icon] -> flex-row.
                // The previous code had: `flex-col-reverse sm:flex-row`.
                // User had: Icon (Left/First) ... Bubble (Right/Second).
                // Parent is Bottom Right.
                // So: [Icon] [Bubble] | (Screen Edge)
                // That means Icon is to the LEFT of Bubble.
                // That pushes the bubble off-screen if parent is `right-6`.
                // Wait, previous code `flex-col-reverse sm:flex-row`.
                // If parent is `right-6`, the whole flex container is anchored at right-6.
                // Children align end? or start? 
                // Defaults to stretch/start.
                // If [Icon] [Bubble], and anchored Right.
                // Then Bubble is rightmost. Icon is left of Bubble.
                // So [Icon] [Bubble] | 
                // This works.
                // The pointer on bubble should point to LEFT (to the icon).
                />
                {/* Mobile Pointer (Bottom) */}
                <div
                    className="sm:hidden absolute -bottom-2 right-6 w-0 h-0
            border-l-[8px] border-l-transparent
            border-t-[10px] border-t-blue-700
            border-r-[8px] border-r-transparent"
                />

                {/* Close Button (Close just bubble? or widget? user request 'open text model', implies bubble is toggleable. close button inside probably closes bubble) */}
                <button
                    onClick={handleCloseBubble}
                    className="absolute -top-2 -right-2 bg-white rounded-full p-1
            text-gray-500 hover:text-red-500 shadow-md transition-colors z-10"
                    aria-label="Close"
                >
                    <X size={14} />
                </button>

                {/* Content */}
                <div className="flex flex-col gap-3">
                    <p className="text-white text-sm font-medium leading-snug">
                        Need help booking? Click below to reserve your slot.
                    </p>

                    <button
                        onClick={(e) => {
                            e.stopPropagation(); // Prevent double triggering if parent click also books
                            handleBooking();
                        }}
                        className="bg-white text-blue-600 text-sm font-bold py-2 px-5
              rounded-full w-fit shadow-sm hover:bg-blue-50 transition-colors"
                    >
                        Book Now
                    </button>

                    <p className="text-white text-xs font-medium">
                        Or Call us at +91 6209628084
                    </p>
                </div>
            </div>
        </div>
    );
};

export default FloatingCTA;
