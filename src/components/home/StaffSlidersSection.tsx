"use client";

import React, { useRef, useEffect, useState } from "react";
// Assuming these imports are correct for your project
import {
    staffData,
    StaffCard, 
    PRIMARY_COLOR
} from "@/data/home-data";


const useInfiniteScroll = (speed: number = 0.5) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let animationFrameId: number;
        let currentScroll = 0;

        const animateScroll = () => {
            // Pause animation if hovered
            if (isHovered) {
                animationFrameId = requestAnimationFrame(animateScroll);
                return;
            }
            

            const singleSetWidth = container.scrollWidth / 2;
            
            currentScroll -= speed; // Move left

            if (currentScroll <= -singleSetWidth) {
                currentScroll = 0;
            }

            // Apply the translation style
            container.style.transform = `translateX(${currentScroll}px)`;

            animationFrameId = requestAnimationFrame(animateScroll);
        };

        // Start the animation loop
        animationFrameId = requestAnimationFrame(animateScroll);

        // Cleanup: stop the animation when the component unmounts
        return () => cancelAnimationFrame(animationFrameId);
    }, [speed, isHovered]);

    return { 
        containerRef, 
        onMouseEnter: () => setIsHovered(true),
        onMouseLeave: () => setIsHovered(false)
    };
};


interface SliderProps {
    title: string;
    children: React.ReactNode;
    scrollSpeed?: number;
}

const HorizontalScrollSlider = ({ title, children, scrollSpeed = 0.5 }: SliderProps) => {
    const { containerRef, onMouseEnter, onMouseLeave } = useInfiniteScroll(scrollSpeed);

    return (
        <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white uppercase tracking-wide">
                {title}
            </h3>

            {/* Auto Slider Wrapper - Attach Mouse Handlers for Pause/Resume */}
            <div 
                className="relative overflow-hidden"
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
            >
                {/* Scroll Track - Attach the Ref */}
                <div 
                    ref={containerRef}
                    className="flex gap-8 w-max" 
                    style={{ willChange: 'transform' }}
                >
                    {/* Map children to ensure they don't shrink */}
                    {React.Children.map(children, child => (
                        <div className="flex-shrink-0">
                            {child}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};



export default function StaffSlidersSection() {
    // Filter staff data into categories
    const chefStaff = staffData.filter(s => s.role === "Chef" || s.role === "Cook");
    const bartenderStaff = staffData.filter(s => s.role === "Bartender");
    const waiterStaff = staffData.filter(s => s.role === "Waiter" || s.role === "Cleaner");

    return (
        <section
            className="py-20"
            style={{ backgroundColor: PRIMARY_COLOR }}
        >
            <div className="max-w-7xl mx-auto px-6 space-y-20">

                {/* 1. Chefs Slider (Speed 0.4) */}
                <HorizontalScrollSlider title="Meet Our Top Chefs & Cooks" scrollSpeed={0.4}>
                    {/* Rendered cards must be duplicated for the infinite loop to work */}
                    {chefStaff.map((staff, i) => <StaffCard key={i} staff={staff} />)}
                    {chefStaff.map((staff, i) => <StaffCard key={`dup-chef-${i}`} staff={staff} />)}
                </HorizontalScrollSlider>

                {/* 2. Bartenders Slider (Default Speed 0.5) */}
                <HorizontalScrollSlider title="Professional Bartenders"> 
                    {bartenderStaff.map((staff, i) => <StaffCard key={i} staff={staff} />)}
                    {bartenderStaff.map((staff, i) => <StaffCard key={`dup-bartender-${i}`} staff={staff} />)}
                </HorizontalScrollSlider>

                {/* 3. Waiters Slider (Speed 0.6) */}
                <HorizontalScrollSlider title="Attentive Waiters & Event Cleaners" scrollSpeed={0.6}>
                    {waiterStaff.map((staff, i) => <StaffCard key={i} staff={staff} />)}
                    {waiterStaff.map((staff, i) => <StaffCard key={`dup-waiter-${i}`} staff={staff} />)}
                </HorizontalScrollSlider>

            </div>
        </section>
    );
}