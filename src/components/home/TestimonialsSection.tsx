"use client";

import React, { useRef, useEffect, useState } from "react";
// Assuming these imports are correct for your project
import { testimonials, TestimonialCard, PRIMARY_COLOR } from "@/data/home-data";

// Configuration
const SCROLL_SPEED = 0.5; // Pixels per frame. Adjust for desired speed.

export default function TestimonialsSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let animationFrameId: number;
        let currentScroll = 0;

        const animateScroll = () => {
            // Check if the user is hovering over the container
            if (isHovered) {
                animationFrameId = requestAnimationFrame(animateScroll);
                return; // Skip update if paused
            }
            
            // 1. Calculate the full width of one set of testimonials
            // The container holds two sets, so we only need to scroll the width of one set.
            const singleSetWidth = container.scrollWidth / 2;
            
            // 2. Update the scroll position
            currentScroll -= SCROLL_SPEED; // Move left

            // 3. Check for the loop point (when the first set has fully scrolled off-screen)
            if (currentScroll <= -singleSetWidth) {
                // Reset scroll position to create the infinite loop effect
                currentScroll = 0;
            }

            // 4. Apply the translation style
            container.style.transform = `translateX(${currentScroll}px)`;

            // Request the next frame
            animationFrameId = requestAnimationFrame(animateScroll);
        };

        // Start the animation loop
        animationFrameId = requestAnimationFrame(animateScroll);

        // Cleanup function to stop the animation when the component unmounts
        return () => cancelAnimationFrame(animationFrameId);
    }, [isHovered]); // Re-run effect if hover state changes to pause/unpause

    return (
        <section 
            className="py-20"
            style={{ backgroundColor: PRIMARY_COLOR }}
            onMouseEnter={() => setIsHovered(true)} // Handle hover to pause
            onMouseLeave={() => setIsHovered(false)} // Handle leave to resume
        >
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-extrabold text-center text-white mb-12 uppercase tracking-wide">
                    Customer Stories
                </h2>

                {/* The parent container needs overflow-hidden */}
                <div className="relative overflow-hidden">
                    {/* The container we will animate */}
                    <div 
                        ref={containerRef}
                        className="flex gap-8 w-max"
                        style={{ willChange: 'transform' }} // Optimization hint
                    >
                        {/* Original Set */}
                        {testimonials.map((t, index) => (
                            // Ensure each card has `flex-shrink-0`
                            <div key={index} className="flex-shrink-0">
                                <TestimonialCard testimonial={t} />
                            </div>
                        ))}

                        {/* Duplicate for seamless infinite loop */}
                        {/* We use a different key to avoid React errors */}
                        {testimonials.map((t, index) => (
                            <div key={`dup-test-${index}`} className="flex-shrink-0">
                                <TestimonialCard testimonial={t} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}