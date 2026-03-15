"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { CalendarCheck, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface FloatingCTAProps {
    role?: string;
}

const FloatingCTA = ({ role }: FloatingCTAProps) => {
    const [isWidgetVisible, setIsWidgetVisible] = useState(false);
    const [isBubbleOpen, setIsBubbleOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [activeType, setActiveType] = useState<"booking" | "whatsapp">("booking");
    const [isUserInteracted, setIsUserInteracted] = useState(false);

    const router = useRouter();
    const pathname = usePathname();

    const WHATSAPP_NUMBER = "916209628084";
    const WHATSAPP_MESSAGE = "Hi Tastico, I need help with booking a service.";

    // Logic to handle auto-cycling
    useEffect(() => {
        setIsMounted(true);
        
        // Don't show on booking page OR if user is ADMIN/SUPER_ADMIN
        if (pathname === "/user/booking/create" || role === "ADMIN" || role === "SUPER_ADMIN") return;

        // Slide in the icon initially
        const slideInTimer = setTimeout(() => {
            setIsWidgetVisible(true);
        }, 1500);

        // Auto-open/close cycle
        let cycleInterval: NodeJS.Timeout;
        
        const runCycle = () => {
            if (isUserInteracted) return;

            // Step 1: Show Booking
            setActiveType("booking");
            setIsBubbleOpen(true);

            // Step 2: Hide after 6 seconds
            setTimeout(() => {
                if (isUserInteracted) return;
                setIsBubbleOpen(false);

                // Step 3: Show WhatsApp after a 4 second pause
                setTimeout(() => {
                    if (isUserInteracted) return;
                    setActiveType("whatsapp");
                    setIsBubbleOpen(true);

                    // Step 4: Hide after 6 seconds
                    setTimeout(() => {
                        if (isUserInteracted) return;
                        setIsBubbleOpen(false);
                    }, 6000);
                }, 4000);
            }, 6000);
        };

        // Start cycle after initial delay
        const initialDelay = setTimeout(runCycle, 6000);

        return () => {
            clearTimeout(slideInTimer);
            clearTimeout(initialDelay);
        };
    }, [pathname, role, isUserInteracted]);

    const handleBooking = useCallback(() => {
        setIsBubbleOpen(false);
        setIsUserInteracted(true);
        router.push("/user/booking/create");
    }, [router]);

    const handleWhatsapp = useCallback(() => {
        setIsBubbleOpen(false);
        setIsUserInteracted(true);
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
        window.open(url, "_blank");
    }, []);

    const toggleBubble = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isBubbleOpen) {
            setIsBubbleOpen(false);
        } else {
            setIsBubbleOpen(true);
        }
        setIsUserInteracted(true);
    };

    const handleCloseBubble = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsBubbleOpen(false);
        setIsUserInteracted(true);
    };

    if (!isMounted || pathname === "/user/booking/create" || role === "ADMIN" || role === "SUPER_ADMIN")
        return null;

    return (
        <div
            className={cn(
                "fixed bottom-6 right-6 z-50 flex flex-col-reverse items-end gap-4",
                "transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]",
                isWidgetVisible ? "translate-x-0 opacity-100" : "translate-x-[150%] opacity-0"
            )}
        >
            {/* Main Action Button */}
            <button
                onClick={toggleBubble}
                className={cn(
                    "relative w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-[0_15px_30px_rgba(0,0,0,0.3)] flex items-center justify-center transition-all duration-500",
                    "hover:scale-110 active:scale-95 group overflow-hidden border border-white/20",
                    activeType === "booking" 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-[#25D366] text-white" // Official WhatsApp Green
                )}
                aria-label="Contact Support"
            >
                {/* Ping Effect (Attracted Attention) */}
                <div className={cn(
                    "absolute inset-0 rounded-full animate-ping opacity-25",
                    activeType === "booking" ? "bg-white" : "bg-green-300"
                )} />
                
                <div className="relative z-10 transition-all duration-500 transform group-hover:rotate-12">
                    {activeType === "booking" ? (
                        <CalendarCheck size={28} strokeWidth={2.5} />
                    ) : (
                        <FaWhatsapp size={34} />
                    )}
                </div>

                {/* Glass Glint */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </button>

            {/* Notification Bubble */}
            <div
                className={cn(
                    "relative max-w-[260px] sm:max-w-[300px] transition-all duration-500 origin-bottom-right",
                    isBubbleOpen 
                        ? "scale-100 opacity-100 translate-y-0" 
                        : "scale-75 opacity-0 translate-y-4 pointer-events-none"
                )}
            >
                <div className={cn(
                    "p-4 sm:p-5 rounded-[2rem] shadow-2xl backdrop-blur-xl border border-white/20 relative overflow-hidden",
                    activeType === "booking" 
                        ? "bg-primary/95 text-primary-foreground" 
                        : "bg-[#128C7E]/95 text-white" // Deep WhatsApp Green for contrast
                )}>
                    {/* Branded Background Glow */}
                    <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />

                    {/* Close Button */}
                    <button
                        onClick={handleCloseBubble}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/10 hover:bg-black/20 text-white flex items-center justify-center transition-colors"
                    >
                        <X size={14} />
                    </button>

                    <div className="flex flex-col gap-3 relative z-10">
                        <div className="flex items-center gap-2">
                             <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-1.5 shadow-inner">
                                 <Image 
                                    src="/tasticoCap.svg" 
                                    alt="Logo" 
                                    width={20} 
                                    height={20} 
                                    className="object-contain" 
                                 />
                             </div>
                             <span className="font-bold text-[10px] uppercase tracking-widest opacity-80">
                                 {activeType === "booking" ? "Book A Service" : "Chat Support"}
                             </span>
                        </div>
                        
                        <p className="text-[13px] sm:text-sm font-semibold leading-relaxed tracking-tight">
                            {activeType === "booking" 
                                ? "Host the perfect party! Book trusted chefs & bartenders. Call +91-6209628084 for bookings." 
                                : "Need help? Chat with us on WhatsApp or Call +91-6209628084 directly."}
                        </p>

                        <button
                            onClick={activeType === "booking" ? handleBooking : handleWhatsapp}
                            className={cn(
                                "py-2 px-5 rounded-full text-xs sm:text-sm font-black shadow-lg transition-all active:scale-95 self-start uppercase tracking-wider",
                                activeType === "booking"
                                    ? "bg-white text-primary hover:bg-gray-100"
                                    : "bg-white text-[#128C7E] hover:bg-gray-100"
                            )}
                        >
                            {activeType === "booking" ? "Reserve Now" : "Message Us"}
                        </button>
                    </div>
                </div>

                {/* Floating Pointer Shadow */}
                <div className={cn(
                    "absolute -bottom-2 right-8 w-5 h-5 rotate-45 border-r border-b border-white/10 shadow-xl",
                    activeType === "booking" ? "bg-primary/95" : "bg-[#128C7E]/95"
                )} />
            </div>
        </div>
    );
};

export default FloatingCTA;
