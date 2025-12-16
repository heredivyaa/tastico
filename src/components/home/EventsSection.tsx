"use client";

import React from 'react';
import { eventTypes, PRIMARY_COLOR } from '@/data/home-data';

export default function EventsSection() {
    return (
        <section className={`py-20 bg-[${PRIMARY_COLOR}]`}>
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-extrabold text-center text-white mb-12 uppercase tracking-wide">
                    Plan Your Perfect Event
                </h2>
                <div className="flex overflow-x-auto gap-6 p-4 -mx-6 md:p-8 md:-mx-8 scrollbar-hide justify-start">
                    {eventTypes.map((event, index) => (
                        <a key={index} href={`/events/${event.name.replace(/\s/g, '-').toLowerCase()}`} className="flex-shrink-0 w-64 cursor-pointer transition transform hover:scale-[1.05]">
                            <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
                                <div
                                    className="h-40 w-full bg-cover bg-center"
                                    style={{ backgroundImage: `url(${event.image})` }}
                                >
                                    <div className="p-3 bg-black/30 h-full flex items-end">
                                        <p className="text-xl font-bold text-white flex items-center">
                                            <event.icon className="mr-2" /> {event.name}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}