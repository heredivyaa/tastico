import React from 'react'
import HeroSection from './HeroSection'
import StaffSlidersSection from './StaffSlidersSection'
import BookingServicesSection from './BookingServicesSection'
import CitiesSection from './CitiesSection'
import EventsSection from './EventsSection'
import MenuSection from './MenuSection'
import TestimonialsSection from './TestimonialsSection'

const HomePage = () => {
  return (
    <div>
                <HeroSection />
                {/* Booking Section */}
                <BookingServicesSection />
                {/* Sliders for all service staff */}
                <StaffSlidersSection />
                
                {/* Events Section (Updated) */}
                <EventsSection />
                
                {/* Menu Section */}
                <MenuSection />
                
                {/* Cities Section */}
                <CitiesSection />
        
        
        
                {/* Customer Feedback */}
                <TestimonialsSection />
    </div>
  )
}

export default HomePage