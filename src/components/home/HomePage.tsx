"use client";

import React from 'react'
import { useSelector } from 'react-redux'
import HeroSection from './HeroSection'
import StaffSlidersSection from './StaffSlidersSection'
import BookingServicesSection from './BookingServicesSection'
import CitiesSection from './CitiesSection'
import EventsSection from './EventsSection'
import MenuSection from './MenuSection'
import DishSliderSection from './DishSliderSection'
import TestimonialsSection from './TestimonialsSection'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { RootState } from '@/store'

// Menu section only for food services (CHEF / COOK)
const HIDE_MENU_FOR: string[] = ['BARTENDER', 'SINGER', 'WAITER', 'CLEANER'];

const HomePage = () => {
  // Enable scroll animations
  useScrollAnimation();

  const selectedServices = useSelector(
    (state: RootState) => state.booking.serviceCategory
  );

  // Hide MenuSection if ANY selected service is Bartender or Singer
  const showMenu =
    selectedServices.length === 0 ||
    !selectedServices.some((s) => HIDE_MENU_FOR.includes(s));

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* Hero Section */}
      <HeroSection />

      {/* Main content sections with enhanced responsive spacing */}
      <div className="space-y-6 xs:space-y-8 sm:space-y-10 md:space-y-12 lg:space-y-16">
        {/* Booking Services Section */}
        <section className="animate-on-scroll slide-up">
          <BookingServicesSection />
        </section>

        {/* Staff Sliders Section */}
        <section className="animate-on-scroll slide-left">
          <StaffSlidersSection />
        </section>

        {/* Events Section */}
        <section className="animate-on-scroll slide-right">
          <EventsSection />
        </section>

        {/* Cities Section */}
        <section className="animate-on-scroll zoom-in">
          <CitiesSection />
        </section>

        {/* Menu Category Section — hidden for Bartender & Singer */}
        {showMenu && (
          <section className="animate-on-scroll slide-up">
            <MenuSection />
          </section>
        )}

        {/* Featured Dish Slider — New Section */}
        {showMenu && (
          <section className="animate-on-scroll flip-in">
            <DishSliderSection />
          </section>
        )}

        {/* Customer Testimonials */}
        <section className="animate-on-scroll zoom-in">
          <TestimonialsSection />
        </section>
      </div>
    </div>
  )
}

export default HomePage
