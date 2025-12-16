import React from 'react'
import HeroSection from './HeroSection'
import StaffSlidersSection from './StaffSlidersSection'
import BookingServicesSection from './BookingServicesSection'
import CitiesSection from './CitiesSection'
import EventsSection from './EventsSection'
import MenuSection from './MenuSection'
import TestimonialsSection from './TestimonialsSection'
import TermsSection from './TermsSection'

const HomePage = () => {
  return (
    <div>
                <HeroSection />
                {/* Sliders for all service staff */}
                <StaffSlidersSection />
                
                {/* Booking Section */}
                <BookingServicesSection />
                
                {/* Cities Section */}
                <CitiesSection />
        
                {/* Events Section (Updated) */}
                <EventsSection />
        
                {/* Menu Section */}
                <MenuSection />
        
                {/* Customer Feedback */}
                <TestimonialsSection />
        
                {/* Terms and Conditions */}
                <TermsSection />
    </div>
  )
}

export default HomePage