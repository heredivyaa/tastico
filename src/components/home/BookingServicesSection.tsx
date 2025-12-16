"use client";

import React from 'react';
import { ServiceBookingCard, LuChefHat, GiCook, FaGlassMartini, FaUserTie, GiVacuumCleaner } from '@/data/home-data';

export default function BookingServicesSection() {
    return (
        <section className="py-20 ">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-extrabold text-center  mb-12 uppercase tracking-wide">
                    Book The Service
                </h2>
                <p className="text-center text-lg text-gray-300 mb-10 max-w-3xl mx-auto">
                    Select a service below to start your personalized booking process: choose event, date, number of people, and menu.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-6xl mx-auto">
                    <ServiceBookingCard name="Chef" icon={LuChefHat} price="₹3500+" />
                    <ServiceBookingCard name="Cook" icon={GiCook} price="₹2000+" />
                    <ServiceBookingCard name="Bartender" icon={FaGlassMartini} price="₹1800+" />
                    <ServiceBookingCard name="Waiter" icon={FaUserTie} price="₹1200+" />
                    <ServiceBookingCard name="Cleaner" icon={GiVacuumCleaner} price="₹1000+" />
                </div>
            </div>
        </section>
    );
}