"use client";

import React from 'react'
import HeroSection from './HeroSection'
import StaffSlidersSection from './StaffSlidersSection'
import BookingServicesSection from './BookingServicesSection'
import CitiesSection from './CitiesSection'
import EventsSection from './EventsSection'
import MenuSection from './MenuSection'
import TestimonialsSection from './TestimonialsSection'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const HomePage = () => {
  // Enable scroll animations
  useScrollAnimation();

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Main content sections with enhanced responsive spacing */}
      <div className="space-y-6 xs:space-y-8 sm:space-y-10 md:space-y-12 lg:space-y-16">
        {/* Booking Services Section */}
        <section className="animate-on-scroll">
          <BookingServicesSection />
        </section>
        
        {/* Staff Sliders Section */}
        <section className="animate-on-scroll">
          <StaffSlidersSection />
        </section>
        
        {/* Events Section */}
        <section className="animate-on-scroll">
          <EventsSection />
        </section>
        
        {/* Menu Section */}
        <section className="animate-on-scroll">
          <MenuSection />
        </section>
        
        {/* Cities Section */}
        <section className="animate-on-scroll">
          <CitiesSection />
        </section>
        
        {/* Customer Testimonials */}
        <section className="animate-on-scroll">
          <TestimonialsSection />
        </section>
      </div>
    </div>
  )
}

export default HomePage